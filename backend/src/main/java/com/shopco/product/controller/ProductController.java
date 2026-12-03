package com.shopco.product.controller;

import com.shopco.common.dto.PageResponse;
import com.shopco.product.dto.ProductDetailDto;
import com.shopco.product.dto.ProductFilter;
import com.shopco.product.dto.ProductSummaryDto;
import com.shopco.product.service.ProductService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/products")
@RequiredArgsConstructor
public class ProductController {

    private final ProductService productService;

    // Category page, search, and the home page sections (New Arrivals = sort NEWEST, Top Selling = sort POPULAR)
    @GetMapping
    public PageResponse<ProductSummaryDto> getProducts(@Valid @ModelAttribute ProductFilter filter) {
        return productService.findProducts(filter);
    }

    @GetMapping("/{slug}")
    public ProductDetailDto getProduct(@PathVariable String slug) {
        return productService.findBySlug(slug);
    }

    // "You might also like" section of the product page
    @GetMapping("/{slug}/related")
    public List<ProductSummaryDto> getRelatedProducts(@PathVariable String slug) {
        return productService.findRelated(slug);
    }
}
