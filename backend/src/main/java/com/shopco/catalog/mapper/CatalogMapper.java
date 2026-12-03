package com.shopco.catalog.mapper;

import com.shopco.catalog.dto.CategoryDto;
import com.shopco.catalog.dto.ColorDto;
import com.shopco.catalog.dto.DressStyleDto;
import com.shopco.catalog.dto.SizeDto;
import com.shopco.catalog.entity.Category;
import com.shopco.catalog.entity.Color;
import com.shopco.catalog.entity.DressStyle;
import com.shopco.catalog.entity.Size;
import org.springframework.stereotype.Component;

/**
 * Converts the catalog lookup entities into DTOs. Used by the product feature.
 */
@Component
public class CatalogMapper {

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
}
