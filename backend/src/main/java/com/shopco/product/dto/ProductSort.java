package com.shopco.product.dto;

import org.springframework.data.domain.Sort;

/**
 * The sort options of the category page. The id is added last so that
 * products with the same value always come back in the same order across pages.
 */
public enum ProductSort {

    POPULAR(Sort.by(Sort.Direction.DESC, "soldCount")),
    NEWEST(Sort.by(Sort.Direction.DESC, "createdAt")),
    PRICE_ASC(Sort.by(Sort.Direction.ASC, "price")),
    PRICE_DESC(Sort.by(Sort.Direction.DESC, "price")),
    RATING(Sort.by(Sort.Direction.DESC, "rating"));

    private final Sort sort;

    ProductSort(Sort sort) {
        this.sort = sort.and(Sort.by("id"));
    }

    public Sort toSort() {
        return sort;
    }
}
