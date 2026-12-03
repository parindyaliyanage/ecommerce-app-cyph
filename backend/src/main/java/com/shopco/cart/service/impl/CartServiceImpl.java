package com.shopco.cart.service.impl;

import com.shopco.cart.dto.AddCartItemRequest;
import com.shopco.cart.dto.CartDto;
import com.shopco.cart.dto.CartSummaryDto;
import com.shopco.cart.entity.Cart;
import com.shopco.cart.entity.CartItem;
import com.shopco.cart.entity.PromoCode;
import com.shopco.cart.mapper.CartMapper;
import com.shopco.cart.repository.CartItemRepository;
import com.shopco.cart.repository.CartRepository;
import com.shopco.cart.repository.PromoCodeRepository;
import com.shopco.cart.service.CartPricingCalculator;
import com.shopco.cart.service.CartService;
import com.shopco.catalog.entity.Color;
import com.shopco.catalog.entity.Size;
import com.shopco.common.exception.BadRequestException;
import com.shopco.common.exception.ResourceNotFoundException;
import com.shopco.product.entity.Product;
import com.shopco.product.repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.UUID;

@Service
@RequiredArgsConstructor
@Transactional
public class CartServiceImpl implements CartService {

    private static final int MAX_QUANTITY = 99;

    private final CartRepository cartRepository;
    private final CartItemRepository cartItemRepository;
    private final ProductRepository productRepository;
    private final PromoCodeRepository promoCodeRepository;
    private final CartMapper cartMapper;
    private final CartPricingCalculator pricingCalculator;

    @Override
    public CartDto createCart() {
        return toDto(cartRepository.save(new Cart()));
    }

    @Override
    @Transactional(readOnly = true)
    public CartDto getCart(UUID cartId) {
        return toDto(getCartEntity(cartId));
    }

    // Adding the same product, color and size again increases the quantity of the existing row
    @Override
    public CartDto addItem(UUID cartId, AddCartItemRequest request) {
        Cart cart = getCartEntity(cartId);
        Product product = productRepository.findById(request.productId())
                .orElseThrow(() -> new ResourceNotFoundException("Product not found: " + request.productId()));
        Color color = findProductColor(product, request.colorId());
        Size size = findProductSize(product, request.sizeId());

        // Compared by id, because Hibernate may give us a lazy proxy object for the same row
        CartItem existing = cart.getItems().stream()
                .filter(item -> item.getProduct().getId().equals(product.getId())
                        && item.getColor().getId().equals(color.getId())
                        && item.getSize().getId().equals(size.getId()))
                .findFirst()
                .orElse(null);

        if (existing != null) {
            existing.setQuantity(checkQuantity(existing.getQuantity() + request.quantity()));
        } else {
            CartItem item = new CartItem();
            item.setCart(cart);
            item.setProduct(product);
            item.setColor(color);
            item.setSize(size);
            item.setQuantity(checkQuantity(request.quantity()));
            cart.getItems().add(cartItemRepository.save(item));
        }
        return toDto(cart);
    }

    @Override
    public CartDto updateItemQuantity(UUID cartId, Long itemId, int quantity) {
        Cart cart = getCartEntity(cartId);
        findItem(cart, itemId).setQuantity(checkQuantity(quantity));
        return toDto(cart);
    }

    // orphanRemoval on Cart.items deletes the row when it is removed from the list
    @Override
    public CartDto removeItem(UUID cartId, Long itemId) {
        Cart cart = getCartEntity(cartId);
        cart.getItems().remove(findItem(cart, itemId));
        return toDto(cart);
    }

    @Override
    public CartDto applyPromoCode(UUID cartId, String code) {
        Cart cart = getCartEntity(cartId);
        PromoCode promoCode = promoCodeRepository.findByCodeIgnoreCaseAndActiveTrue(code.trim())
                .orElseThrow(() -> new BadRequestException("Invalid promo code: " + code));
        cart.setPromoCode(promoCode);
        return toDto(cart);
    }

    private Cart getCartEntity(UUID cartId) {
        return cartRepository.findById(cartId)
                .orElseThrow(() -> new ResourceNotFoundException("Cart not found: " + cartId));
    }

    private CartItem findItem(Cart cart, Long itemId) {
        return cart.getItems().stream()
                .filter(item -> item.getId().equals(itemId))
                .findFirst()
                .orElseThrow(() -> new ResourceNotFoundException("Cart item not found: " + itemId));
    }

    // The chosen color must be one the product is actually sold in
    private Color findProductColor(Product product, Long colorId) {
        return product.getColors().stream()
                .filter(color -> color.getId().equals(colorId))
                .findFirst()
                .orElseThrow(() -> new BadRequestException("Color is not available for this product"));
    }

    private Size findProductSize(Product product, Long sizeId) {
        return product.getSizes().stream()
                .filter(size -> size.getId().equals(sizeId))
                .findFirst()
                .orElseThrow(() -> new BadRequestException("Size is not available for this product"));
    }

    private int checkQuantity(int quantity) {
        if (quantity > MAX_QUANTITY) {
            throw new BadRequestException("Quantity cannot be more than " + MAX_QUANTITY);
        }
        return quantity;
    }

    private CartDto toDto(Cart cart) {
        BigDecimal subtotal = cart.getItems().stream()
                .map(cartMapper::lineTotal)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        PromoCode promo = cart.getPromoCode();
        CartSummaryDto summary = pricingCalculator.calculate(
                subtotal,
                promo != null ? promo.getCode() : null,
                promo != null ? promo.getDiscountPercent() : null);

        return new CartDto(
                cart.getId(),
                cart.getItems().stream().map(cartMapper::toDto).toList(),
                summary);
    }
}
