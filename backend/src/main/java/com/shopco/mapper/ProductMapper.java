package com.shopco.mapper;

import com.shopco.dto.CategoryDto;
import com.shopco.dto.ColorDto;
import com.shopco.dto.DressStyleDto;
import com.shopco.dto.ProductDetailDto;
import com.shopco.dto.ProductSummaryDto;
import com.shopco.dto.SizeDto;
import com.shopco.entity.Category;
import com.shopco.entity.Color;
import com.shopco.entity.DressStyle;
import com.shopco.entity.Product;
import com.shopco.entity.ProductImage;
import com.shopco.entity.Size;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.math.RoundingMode;

/**
 * Converts entities into the DTOs returned by the API.
 */
@Component
public class ProductMapper {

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
                toDto(product.getCategory()),
                toDto(product.getDressStyle()),
                product.getImages().stream().map(ProductImage::getUrl).toList(),
                product.getColors().stream().map(this::toDto).toList(),
                product.getSizes().stream().map(this::toDto).toList());
    }

    public CategoryDto toDto(Category category) {
        return new CategoryDto(category.getId(), category.getName(), category.getSlug());
    }

    public DressStyleDto toDto(DressStyle style) {
        return new DressStyleDto(style.getId(), style.getName(), style.getSlug(), style.getImageUrl());
    }

    public ColorDto toDto(Color color) {
        return new ColorDto(color.getId(), color.getName(), color.getHexCode());
    }

    public SizeDto toDto(Size size) {
        return new SizeDto(size.getId(), size.getName());
    }

    // Images are ordered by sortOrder, so the first one is the main image
    private String mainImageUrl(Product product) {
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
