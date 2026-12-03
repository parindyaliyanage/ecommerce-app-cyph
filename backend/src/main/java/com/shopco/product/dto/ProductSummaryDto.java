package com.shopco.product.dto;

import java.math.BigDecimal;

/**
 * The data shown on a product card.
 */
public record ProductSummaryDto(
        Long id,
        String name,
        String slug,
        String imageUrl,
        BigDecimal price,
        BigDecimal originalPrice,
        Integer discountPercent,
        BigDecimal rating,
        int reviewCount) {
}
