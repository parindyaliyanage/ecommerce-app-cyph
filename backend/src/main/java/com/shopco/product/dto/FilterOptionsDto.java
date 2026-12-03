package com.shopco.product.dto;

import com.shopco.catalog.dto.CategoryDto;
import com.shopco.catalog.dto.ColorDto;
import com.shopco.catalog.dto.DressStyleDto;
import com.shopco.catalog.dto.SizeDto;
import java.util.List;

/**
 * Everything the category page sidebar needs to draw its filters.
 */
public record FilterOptionsDto(
        List<CategoryDto> categories,
        List<DressStyleDto> dressStyles,
        List<ColorDto> colors,
        List<SizeDto> sizes,
        PriceRange priceRange) {
}
