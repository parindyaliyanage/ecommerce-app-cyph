package com.shopco.product.service;

import com.shopco.product.dto.FilterOptionsDto;

public interface FilterService {

    /**
     * Categories, dress styles, colors, sizes and price range for the product filters.
     */
    FilterOptionsDto getFilterOptions();
}
