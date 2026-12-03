package com.shopco.cart.dto;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;

/**
 * Body of PATCH /api/carts/{cartId}/items/{itemId} (the - and + buttons).
 */
public record UpdateCartItemRequest(@NotNull @Min(1) @Max(99) Integer quantity) {
}
