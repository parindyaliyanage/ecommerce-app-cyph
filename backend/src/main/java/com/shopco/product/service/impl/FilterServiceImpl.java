package com.shopco.product.service.impl;

import com.shopco.catalog.mapper.CatalogMapper;
import com.shopco.catalog.repository.CategoryRepository;
import com.shopco.catalog.repository.ColorRepository;
import com.shopco.catalog.repository.DressStyleRepository;
import com.shopco.catalog.repository.SizeRepository;
import com.shopco.product.dto.FilterOptionsDto;
import com.shopco.product.repository.ProductRepository;
import com.shopco.product.service.FilterService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class FilterServiceImpl implements FilterService {

    private final CategoryRepository categoryRepository;
    private final DressStyleRepository dressStyleRepository;
    private final ColorRepository colorRepository;
    private final SizeRepository sizeRepository;
    private final ProductRepository productRepository;
    private final CatalogMapper catalogMapper;

    @Override
    public FilterOptionsDto getFilterOptions() {
        return new FilterOptionsDto(
                categoryRepository.findAllByOrderByIdAsc().stream().map(catalogMapper::toDto).toList(),
                dressStyleRepository.findAllByOrderByIdAsc().stream().map(catalogMapper::toDto).toList(),
                colorRepository.findAllByOrderByIdAsc().stream().map(catalogMapper::toDto).toList(),
                sizeRepository.findAllByOrderBySortOrderAsc().stream().map(catalogMapper::toDto).toList(),
                productRepository.findPriceRange());
    }
}
