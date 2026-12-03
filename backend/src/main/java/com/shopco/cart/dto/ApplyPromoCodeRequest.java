package com.shopco.cart.dto;

import jakarta.validation.constraints.NotBlank;

/**
 * Body of PUT /api/carts/{cartId}/promo-code ("Add promo code" + Apply).
 */
public record ApplyPromoCodeRequest(@NotBlank String code) {
}
