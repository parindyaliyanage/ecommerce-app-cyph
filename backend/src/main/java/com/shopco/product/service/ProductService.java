package com.shopco.product.service;

import com.shopco.common.dto.PageResponse;
import com.shopco.product.dto.ProductDetailDto;
import com.shopco.product.dto.ProductFilter;
import com.shopco.product.dto.ProductSummaryDto;

import java.util.List;

public interface ProductService {

    /**
     * Products matching the given filters, sorted and paged.
     */
    PageResponse<ProductSummaryDto> findProducts(ProductFilter filter);

    /**
     * @throws com.shopco.common.exception.ResourceNotFoundException if no product has this slug
     */
    ProductDetailDto findBySlug(String slug);

    /**
     * Up to four best sellers from the same category, excluding the product itself.
     */
    List<ProductSummaryDto> findRelated(String slug);
}
