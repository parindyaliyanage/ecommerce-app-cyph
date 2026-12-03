package com.shopco.cart.service;

import com.shopco.cart.dto.CartSummaryDto;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.math.RoundingMode;

/**
 * Calculates the cart's order summary. Kept separate from CartService so the
 * money rules can be unit tested without a database.
 *
 * total = subtotal - discount + delivery fee
 */
@Component
public class CartPricingCalculator {

    private static final BigDecimal ONE_HUNDRED = BigDecimal.valueOf(100);

    private final BigDecimal deliveryFee;

    public CartPricingCalculator(@Value("${app.pricing.delivery-fee}") BigDecimal deliveryFee) {
        this.deliveryFee = deliveryFee;
    }

    /**
     * @param subtotal        sum of (unit price x quantity) of all items
     * @param promoCode       applied promo code, or null
     * @param discountPercent discount of the promo code, or null
     */
    public CartSummaryDto calculate(BigDecimal subtotal, String promoCode, Integer discountPercent) {
        BigDecimal discount = BigDecimal.ZERO;
        if (discountPercent != null) {
            discount = subtotal.multiply(BigDecimal.valueOf(discountPercent))
                    .divide(ONE_HUNDRED, 2, RoundingMode.HALF_UP);
        }

        // An empty cart has nothing to deliver
        BigDecimal delivery = subtotal.signum() > 0 ? deliveryFee : BigDecimal.ZERO;

        BigDecimal total = subtotal.subtract(discount).add(delivery);

        return new CartSummaryDto(
                money(subtotal),
                promoCode,
                discountPercent,
                money(discount),
                money(delivery),
                money(total));
    }

    private BigDecimal money(BigDecimal value) {
        return value.setScale(2, RoundingMode.HALF_UP);
    }
}
