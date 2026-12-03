package com.shopco.product.mapper;

import com.shopco.catalog.mapper.CatalogMapper;
import com.shopco.product.dto.ProductDetailDto;
import com.shopco.product.dto.ProductSummaryDto;
import com.shopco.product.entity.Product;
import com.shopco.product.entity.ProductImage;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.math.RoundingMode;

/**
 * Converts products into the DTOs returned by the API.
 */
@Component
@RequiredArgsConstructor
public class ProductMapper {

    private final CatalogMapper catalogMapper;

    public ProductSummaryDto toSummary(Product product) {
        return new ProductSummaryDto(
                product.getId(),
                product.getName(),
                product.getSlug(),
                mainImageUrl(product),
                product.getPrice(),
                product.getOriginalPrice(),
                discountPercent(product),
                product.getRating(),
                product.getReviewCount());
    }

    public ProductDetailDto toDetail(Product product) {
        return new ProductDetailDto(
                product.getId(),
                product.getName(),
                product.getSlug(),
                product.getDescription(),
                product.getDetails(),
                product.getPrice(),
                product.getOriginalPrice(),
                discountPercent(product),
                product.getRating(),
                product.getReviewCount(),
                catalogMapper.toDto(product.getCategory()),
                catalogMapper.toDto(product.getDressStyle()),
                product.getImages().stream().map(ProductImage::getUrl).toList(),
                product.getColors().stream().map(catalogMapper::toDto).toList(),
                product.getSizes().stream().map(catalogMapper::toDto).toList());
    }

    // Images are ordered by sortOrder, so the first one is the main image
    public String mainImageUrl(Product product) {
        return product.getImages().isEmpty() ? null : product.getImages().get(0).getUrl();
    }

    // e.g. price 240, original 300 -> 20 (%). Null when the product is not on sale.
    private Integer discountPercent(Product product) {
        BigDecimal original = product.getOriginalPrice();
        if (original == null) {
            return null;
        }
        BigDecimal saved = original.subtract(product.getPrice());
        return saved.multiply(BigDecimal.valueOf(100))
                .divide(original, 0, RoundingMode.HALF_UP)
                .intValue();
    }
}
