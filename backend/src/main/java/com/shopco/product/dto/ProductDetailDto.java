package com.shopco.product.dto;

import com.shopco.catalog.dto.CategoryDto;
import com.shopco.catalog.dto.ColorDto;
import com.shopco.catalog.dto.DressStyleDto;
import com.shopco.catalog.dto.SizeDto;
import java.math.BigDecimal;
import java.util.List;

/**
 * The data shown on the product detail page.
 */
public record ProductDetailDto(
        Long id,
        String name,
        String slug,
        String description,
        String details,
        BigDecimal price,
        BigDecimal originalPrice,
        Integer discountPercent,
        BigDecimal rating,
        int reviewCount,
        CategoryDto category,
        DressStyleDto dressStyle,
        List<String> images,
        List<ColorDto> colors,
        List<SizeDto> sizes) {
}
