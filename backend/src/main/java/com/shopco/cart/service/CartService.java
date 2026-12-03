package com.shopco.cart.service;

import com.shopco.cart.dto.AddCartItemRequest;
import com.shopco.cart.dto.CartDto;

import java.util.UUID;

/**
 * Every method returns the full cart after the change, including the price summary.
 */
public interface CartService {

    CartDto createCart();

    CartDto getCart(UUID cartId);

    /**
     * Adds a product in the chosen color and size. If the same combination is
     * already in the cart, its quantity is increased instead.
     */
    CartDto addItem(UUID cartId, AddCartItemRequest request);

    CartDto updateItemQuantity(UUID cartId, Long itemId, int quantity);

    CartDto removeItem(UUID cartId, Long itemId);

    CartDto applyPromoCode(UUID cartId, String code);
}
