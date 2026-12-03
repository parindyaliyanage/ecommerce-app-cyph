package com.shopco.product.controller;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.test.web.servlet.MockMvc;

import static org.hamcrest.Matchers.contains;
import static org.hamcrest.Matchers.everyItem;
import static org.hamcrest.Matchers.lessThanOrEqualTo;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

/**
 * Calls the product endpoints over HTTP (simulated by MockMvc) against the seeded database.
 */
@SpringBootTest
@ActiveProfiles("test")
@AutoConfigureMockMvc
class ProductControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Test
    void returnsFirstPageWithNineProductsByDefault() throws Exception {
        mockMvc.perform(get("/api/products"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.content.length()").value(9))
                .andExpect(jsonPath("$.page").value(0))
                .andExpect(jsonPath("$.totalElements").value(13))
                .andExpect(jsonPath("$.totalPages").value(2));
    }

    @Test
    void returnsNewArrivalsForHomePage() throws Exception {
        mockMvc.perform(get("/api/products").param("sort", "NEWEST").param("size", "4"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.content[*].name").value(contains(
                        "T-shirt with Tape Details", "Skinny Fit Jeans", "Checkered Shirt", "Sleeve Striped T-shirt")));
    }

    @Test
    void returnsTopSellingForHomePage() throws Exception {
        mockMvc.perform(get("/api/products").param("sort", "POPULAR").param("size", "4"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.content[*].name").value(contains(
                        "Vertical Striped Shirt", "Courage Graphic T-shirt", "Loose Fit Bermuda Shorts", "Faded Skinny Jeans")));
    }

    @Test
    void combinesFilters() throws Exception {
        mockMvc.perform(get("/api/products")
                        .param("category", "t-shirts")
                        .param("colors", "Black,White")
                        .param("maxPrice", "150"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.totalElements").value(5))
                .andExpect(jsonPath("$.content[*].price").value(everyItem(lessThanOrEqualTo(150.0))));
    }

    @Test
    void calculatesDiscountPercent() throws Exception {
        mockMvc.perform(get("/api/products").param("search", "skinny fit"))
                .andExpect(jsonPath("$.content[0].price").value(240.0))
                .andExpect(jsonPath("$.content[0].originalPrice").value(300.0))
                .andExpect(jsonPath("$.content[0].discountPercent").value(20));
    }

    @Test
    void returnsProductDetails() throws Exception {
        mockMvc.perform(get("/api/products/one-life-graphic-t-shirt"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.name").value("One Life Graphic T-shirt"))
                .andExpect(jsonPath("$.discountPercent").value(40))
                .andExpect(jsonPath("$.images.length()").value(3))
                .andExpect(jsonPath("$.colors[*].name").value(contains("Olive", "Forest", "Navy")))
                .andExpect(jsonPath("$.sizes[*].name").value(contains("Small", "Medium", "Large", "X-Large")));
    }

    @Test
    void returnsFourRelatedProductsWithoutTheCurrentOne() throws Exception {
        mockMvc.perform(get("/api/products/one-life-graphic-t-shirt/related"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(4))
                .andExpect(jsonPath("$[?(@.slug == 'one-life-graphic-t-shirt')]").isEmpty());
    }

    @Test
    void returns404ForUnknownProduct() throws Exception {
        mockMvc.perform(get("/api/products/does-not-exist"))
                .andExpect(status().isNotFound());
    }

    @Test
    void returns400ForInvalidParameters() throws Exception {
        mockMvc.perform(get("/api/products").param("size", "500"))
                .andExpect(status().isBadRequest());
        mockMvc.perform(get("/api/products").param("sort", "CHEAPEST"))
                .andExpect(status().isBadRequest());
    }

    @Test
    void returnsFilterOptions() throws Exception {
        mockMvc.perform(get("/api/filters"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.categories.length()").value(5))
                .andExpect(jsonPath("$.dressStyles[*].name").value(contains("Casual", "Formal", "Party", "Gym")))
                .andExpect(jsonPath("$.sizes[0].name").value("XX-Small"))
                .andExpect(jsonPath("$.priceRange.min").value(80.0))
                .andExpect(jsonPath("$.priceRange.max").value(260.0));
    }
}
