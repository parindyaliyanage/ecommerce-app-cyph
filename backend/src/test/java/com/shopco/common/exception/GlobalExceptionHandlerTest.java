package com.shopco.common.exception;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.MediaType;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.transaction.annotation.Transactional;

import static org.hamcrest.Matchers.containsInAnyOrder;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

/**
 * Every kind of error must come back in the same ApiError JSON format.
 */
@SpringBootTest
@ActiveProfiles("test")
@AutoConfigureMockMvc
@Transactional
class GlobalExceptionHandlerTest {

    @Autowired
    private MockMvc mockMvc;

    @Test
    void notFound() throws Exception {
        mockMvc.perform(get("/api/products/does-not-exist"))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.status").value(404))
                .andExpect(jsonPath("$.error").value("Not Found"))
                .andExpect(jsonPath("$.message").value("Product not found: does-not-exist"))
                .andExpect(jsonPath("$.path").value("/api/products/does-not-exist"))
                .andExpect(jsonPath("$.timestamp").exists())
                .andExpect(jsonPath("$.fieldErrors").doesNotExist());
    }

    @Test
    void businessRuleViolation() throws Exception {
        String cartId = createCart();

        mockMvc.perform(put("/api/carts/{id}/promo-code", cartId)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"code\": \"FREESTUFF\"}"))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.message").value("Invalid promo code: FREESTUFF"));
    }

    @Test
    void invalidRequestBodyListsEveryWrongField() throws Exception {
        mockMvc.perform(post("/api/products/one-life-graphic-t-shirt/reviews")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"authorName\": \"\", \"rating\": 6, \"comment\": \"\"}"))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.message").value("Validation failed"))
                .andExpect(jsonPath("$.fieldErrors[*].field").value(containsInAnyOrder("authorName", "rating", "comment")));
    }

    @Test
    void invalidQueryParameter() throws Exception {
        mockMvc.perform(get("/api/products").param("size", "500"))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.fieldErrors[0].field").value("size"))
                .andExpect(jsonPath("$.fieldErrors[0].message").value("must be less than or equal to 50"));
    }

    @Test
    void unknownSortValue() throws Exception {
        mockMvc.perform(get("/api/products").param("sort", "CHEAPEST"))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.fieldErrors[0].field").value("sort"))
                .andExpect(jsonPath("$.fieldErrors[0].message").value("Invalid value"));
    }

    @Test
    void invalidRequestParameter() throws Exception {
        mockMvc.perform(get("/api/products/one-life-graphic-t-shirt/reviews").param("page", "-1"))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.fieldErrors[0].field").value("page"));
    }

    @Test
    void wrongTypeInPath() throws Exception {
        mockMvc.perform(get("/api/carts/not-a-uuid"))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.message").value("Invalid value 'not-a-uuid' for 'cartId'"));
    }

    @Test
    void malformedJson() throws Exception {
        mockMvc.perform(post("/api/newsletter/subscriptions")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{not json"))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.message").value("Request body is missing or is not valid JSON"));
    }

    @Test
    void unknownUrl() throws Exception {
        mockMvc.perform(get("/api/does-not-exist"))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.message").value("No endpoint /api/does-not-exist"));
    }

    @Test
    void wrongHttpMethod() throws Exception {
        mockMvc.perform(delete("/api/products"))
                .andExpect(status().isMethodNotAllowed())
                .andExpect(jsonPath("$.status").value(405));
    }

    private String createCart() throws Exception {
        String response = mockMvc.perform(post("/api/carts")).andReturn().getResponse().getContentAsString();
        return com.jayway.jsonpath.JsonPath.read(response, "$.id");
    }
}
