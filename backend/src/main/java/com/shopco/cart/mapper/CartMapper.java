package com.shopco.cart.mapper;

import com.shopco.cart.dto.CartItemDto;
import com.shopco.cart.entity.CartItem;
import com.shopco.product.entity.Product;
import com.shopco.product.mapper.ProductMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;

@Component
@RequiredArgsConstructor
public class CartMapper {

    private final ProductMapper productMapper;

    public CartItemDto toDto(CartItem item) {
        Product product = item.getProduct();
        return new CartItemDto(
                item.getId(),
                product.getId(),
                product.getName(),
                product.getSlug(),
                productMapper.mainImageUrl(product),
                item.getColor().getName(),
                item.getSize().getName(),
                product.getPrice(),
                item.getQuantity(),
                lineTotal(item));
    }

    public BigDecimal lineTotal(CartItem item) {
        return item.getProduct().getPrice().multiply(BigDecimal.valueOf(item.getQuantity()));
    }
}
