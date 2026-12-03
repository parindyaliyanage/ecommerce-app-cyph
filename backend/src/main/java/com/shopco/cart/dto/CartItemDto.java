package com.shopco.cart.dto;

import java.math.BigDecimal;

/**
 * One row of the cart page: product, chosen color and size, quantity and prices.
 */
public record CartItemDto(
        Long id,
        Long productId,
        String productName,
        String productSlug,
        String imageUrl,
        String colorName,
        String sizeName,
        BigDecimal unitPrice,
        int quantity,
        BigDecimal lineTotal) {
}
