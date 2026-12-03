package com.shopco.product.dto;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.PositiveOrZero;

import java.math.BigDecimal;
import java.util.List;

/**
 * Query parameters of GET /api/products. Every filter is optional.
 * Example: /api/products?category=t-shirts&colors=Black,White&minPrice=50&sort=PRICE_ASC
 */
public record ProductFilter(
        String search,
        String category,
        String style,
        List<String> colors,
        List<String> sizes,
        @PositiveOrZero BigDecimal minPrice,
        @PositiveOrZero BigDecimal maxPrice,
        Boolean onSale,
        ProductSort sort,
        @Min(0) Integer page,
        @Min(1) @Max(50) Integer size) {

    private static final int DEFAULT_PAGE_SIZE = 9;

    public ProductSort sortOrDefault() {
        return sort != null ? sort : ProductSort.POPULAR;
    }

    public int pageOrDefault() {
        return page != null ? page : 0;
    }

    public int sizeOrDefault() {
        return size != null ? size : DEFAULT_PAGE_SIZE;
    }
}
