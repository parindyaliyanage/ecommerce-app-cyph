package com.shopco.cart.service;

import com.shopco.cart.dto.CartSummaryDto;
import org.junit.jupiter.api.Test;

import java.math.BigDecimal;

import static org.assertj.core.api.Assertions.assertThat;

/**
 * Plain unit test: no Spring, no database, just the money rules.
 */
class CartPricingCalculatorTest {

    private final CartPricingCalculator calculator = new CartPricingCalculator(new BigDecimal("15.00"));

    @Test
    void calculatesTheExampleFromTheDesign() {
        // $145 + $180 + $240 with a 20% promo code
        CartSummaryDto summary = calculator.calculate(new BigDecimal("565.00"), "SAVE20", 20);

        assertThat(summary.subtotal()).isEqualByComparingTo("565.00");
        assertThat(summary.discount()).isEqualByComparingTo("113.00");
        assertThat(summary.deliveryFee()).isEqualByComparingTo("15.00");
        assertThat(summary.total()).isEqualByComparingTo("467.00");
    }

    @Test
    void hasNoDiscountWithoutPromoCode() {
        CartSummaryDto summary = calculator.calculate(new BigDecimal("120.00"), null, null);

        assertThat(summary.discount()).isEqualByComparingTo("0.00");
        assertThat(summary.total()).isEqualByComparingTo("135.00");
        assertThat(summary.promoCode()).isNull();
    }

    @Test
    void roundsDiscountToCents() {
        // 10% of 145.55 = 14.555 -> 14.56
        CartSummaryDto summary = calculator.calculate(new BigDecimal("145.55"), "WELCOME10", 10);

        assertThat(summary.discount()).isEqualByComparingTo("14.56");
        assertThat(summary.total()).isEqualByComparingTo("145.99");
    }

    @Test
    void chargesNothingForEmptyCart() {
        CartSummaryDto summary = calculator.calculate(BigDecimal.ZERO, null, null);

        assertThat(summary.deliveryFee()).isEqualByComparingTo("0.00");
        assertThat(summary.total()).isEqualByComparingTo("0.00");
    }
}
