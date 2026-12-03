package com.shopco.cart.dto;

import java.math.BigDecimal;

/**
 * The "Order Summary" box of the cart page.
 * promoCode and discountPercent are null when no promo code is applied.
 */
public record CartSummaryDto(
        BigDecimal subtotal,
        String promoCode,
        Integer discountPercent,
        BigDecimal discount,
        BigDecimal deliveryFee,
        BigDecimal total) {
}
