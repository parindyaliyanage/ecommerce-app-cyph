package com.shopco.cart.controller;

import com.shopco.cart.dto.AddCartItemRequest;
import com.shopco.cart.dto.ApplyPromoCodeRequest;
import com.shopco.cart.dto.CartDto;
import com.shopco.cart.dto.UpdateCartItemRequest;
import com.shopco.cart.service.CartService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import java.util.UUID;

/**
 * Every endpoint returns the whole updated cart, so the frontend can redraw the page from one response.
 */
@RestController
@RequestMapping("/api/carts")
@RequiredArgsConstructor
public class CartController {

    private final CartService cartService;

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public CartDto createCart() {
        return cartService.createCart();
    }

    @GetMapping("/{cartId}")
    public CartDto getCart(@PathVariable UUID cartId) {
        return cartService.getCart(cartId);
    }

    @PostMapping("/{cartId}/items")
    public CartDto addItem(@PathVariable UUID cartId, @Valid @RequestBody AddCartItemRequest request) {
        return cartService.addItem(cartId, request);
    }

    @PatchMapping("/{cartId}/items/{itemId}")
    public CartDto updateItemQuantity(
            @PathVariable UUID cartId,
            @PathVariable Long itemId,
            @Valid @RequestBody UpdateCartItemRequest request) {
        return cartService.updateItemQuantity(cartId, itemId, request.quantity());
    }

    @DeleteMapping("/{cartId}/items/{itemId}")
    public CartDto removeItem(@PathVariable UUID cartId, @PathVariable Long itemId) {
        return cartService.removeItem(cartId, itemId);
    }

    @PutMapping("/{cartId}/promo-code")
    public CartDto applyPromoCode(@PathVariable UUID cartId, @Valid @RequestBody ApplyPromoCodeRequest request) {
        return cartService.applyPromoCode(cartId, request.code());
    }
}
