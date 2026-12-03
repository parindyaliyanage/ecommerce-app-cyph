package com.shopco.dto;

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
