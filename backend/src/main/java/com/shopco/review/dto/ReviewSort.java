package com.shopco.review.dto;

import org.springframework.data.domain.Sort;

/**
 * Sort options of the "All Reviews" dropdown. The id keeps the order stable across pages.
 */
public enum ReviewSort {

    LATEST(Sort.by(Sort.Direction.DESC, "createdAt")),
    OLDEST(Sort.by(Sort.Direction.ASC, "createdAt")),
    HIGHEST(Sort.by(Sort.Direction.DESC, "rating").and(Sort.by(Sort.Direction.DESC, "createdAt"))),
    LOWEST(Sort.by(Sort.Direction.ASC, "rating").and(Sort.by(Sort.Direction.DESC, "createdAt")));

    private final Sort sort;

    ReviewSort(Sort sort) {
        this.sort = sort.and(Sort.by("id"));
    }

    public Sort toSort() {
        return sort;
    }
}
