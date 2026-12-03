package com.shopco.product.service.impl;

import com.shopco.common.dto.PageResponse;
import com.shopco.common.exception.ResourceNotFoundException;
import com.shopco.product.dto.ProductDetailDto;
import com.shopco.product.dto.ProductFilter;
import com.shopco.product.dto.ProductSummaryDto;
import com.shopco.product.entity.Product;
import com.shopco.product.mapper.ProductMapper;
import com.shopco.product.repository.ProductRepository;
import com.shopco.product.repository.ProductSpecifications;
import com.shopco.product.service.ProductService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.CollectionUtils;
import org.springframework.util.StringUtils;

import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class ProductServiceImpl implements ProductService {

    private final ProductRepository productRepository;
    private final ProductMapper productMapper;

    @Override
    public PageResponse<ProductSummaryDto> findProducts(ProductFilter filter) {
        Pageable pageable = PageRequest.of(filter.pageOrDefault(), filter.sizeOrDefault(), filter.sortOrDefault().toSort());
        Page<Product> page = productRepository.findAll(buildSpecification(filter), pageable);
        return PageResponse.of(page, productMapper::toSummary);
    }

    @Override
    public ProductDetailDto findBySlug(String slug) {
        return productMapper.toDetail(getProduct(slug));
    }

    @Override
    public List<ProductSummaryDto> findRelated(String slug) {
        Product product = getProduct(slug);
        return productRepository
                .findTop4ByCategoryIdAndIdNotOrderBySoldCountDesc(product.getCategory().getId(), product.getId())
                .stream()
                .map(productMapper::toSummary)
                .toList();
    }

    private Product getProduct(String slug) {
        return productRepository.findBySlug(slug)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found: " + slug));
    }

    // Adds a condition only for the filters that were actually sent
    private Specification<Product> buildSpecification(ProductFilter filter) {
        List<Specification<Product>> conditions = new ArrayList<>();

        if (StringUtils.hasText(filter.search())) {
            conditions.add(ProductSpecifications.nameContains(filter.search().trim()));
        }
        if (StringUtils.hasText(filter.category())) {
            conditions.add(ProductSpecifications.inCategory(filter.category()));
        }
        if (StringUtils.hasText(filter.style())) {
            conditions.add(ProductSpecifications.hasDressStyle(filter.style()));
        }
        if (!CollectionUtils.isEmpty(filter.colors())) {
            conditions.add(ProductSpecifications.hasAnyColor(filter.colors()));
        }
        if (!CollectionUtils.isEmpty(filter.sizes())) {
            conditions.add(ProductSpecifications.hasAnySize(filter.sizes()));
        }
        if (filter.minPrice() != null) {
            conditions.add(ProductSpecifications.priceAtLeast(filter.minPrice()));
        }
        if (filter.maxPrice() != null) {
            conditions.add(ProductSpecifications.priceAtMost(filter.maxPrice()));
        }
        if (Boolean.TRUE.equals(filter.onSale())) {
            conditions.add(ProductSpecifications.onSale());
        }

        return Specification.allOf(conditions);
    }
}
