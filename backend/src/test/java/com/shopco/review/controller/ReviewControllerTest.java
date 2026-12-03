package com.shopco.review.controller;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.transaction.annotation.Transactional;

import static org.hamcrest.Matchers.contains;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

/**
 * Each test runs in a transaction that is rolled back, so created reviews do not stay in the database.
 */
@SpringBootTest
@ActiveProfiles("test")
@AutoConfigureMockMvc
@Transactional
class ReviewControllerTest {

    private static final String REVIEWS_URL = "/api/products/one-life-graphic-t-shirt/reviews";

    @Autowired
    private MockMvc mockMvc;

    @Test
    void returnsLatestReviewsFirstInPagesOfSix() throws Exception {
        mockMvc.perform(get(REVIEWS_URL))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.content.length()").value(6))
                .andExpect(jsonPath("$.totalElements").value(12))
                .andExpect(jsonPath("$.content[*].authorName").value(contains(
                        "Ava H.", "Liam K.", "Olivia P.", "Ethan R.", "Alex M.", "Samantha D.")));
    }

    @Test
    void loadsNextPage() throws Exception {
        mockMvc.perform(get(REVIEWS_URL).param("page", "1"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.content.length()").value(6))
                .andExpect(jsonPath("$.page").value(1));
    }

    @Test
    void sortsByLowestRating() throws Exception {
        mockMvc.perform(get(REVIEWS_URL).param("sort", "LOWEST"))
                .andExpect(jsonPath("$.content[0].authorName").value("Ethan R."))
                .andExpect(jsonPath("$.content[0].rating").value(3.5));
    }

    @Test
    void createsReviewAndUpdatesProductRating() throws Exception {
        String body = """
                {"authorName": "Test User", "rating": 1, "comment": "Not for me."}
                """;

        mockMvc.perform(post(REVIEWS_URL).contentType(MediaType.APPLICATION_JSON).content(body))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.id").exists())
                .andExpect(jsonPath("$.authorName").value("Test User"))
                .andExpect(jsonPath("$.verified").value(false));

        // 12 reviews summing to 54.5, plus a 1-star review: 55.5 / 13 = 4.27 -> 4.3
        mockMvc.perform(get("/api/products/one-life-graphic-t-shirt"))
                .andExpect(jsonPath("$.reviewCount").value(13))
                .andExpect(jsonPath("$.rating").value(4.3));
    }

    @Test
    void rejectsInvalidReview() throws Exception {
        String body = """
                {"authorName": "", "rating": 6, "comment": "Great"}
                """;

        mockMvc.perform(post(REVIEWS_URL).contentType(MediaType.APPLICATION_JSON).content(body))
                .andExpect(status().isBadRequest());
    }

    @Test
    void rejectsInvalidPageSize() throws Exception {
        mockMvc.perform(get(REVIEWS_URL).param("size", "0"))
                .andExpect(status().isBadRequest());
    }

    @Test
    void returns404ForReviewsOfUnknownProduct() throws Exception {
        mockMvc.perform(get("/api/products/does-not-exist/reviews"))
                .andExpect(status().isNotFound());
    }

    @Test
    void returnsFeaturedReviewsForHomePage() throws Exception {
        mockMvc.perform(get("/api/reviews/featured"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(6))
                .andExpect(jsonPath("$[0].authorName").value("Sarah M."))
                .andExpect(jsonPath("$[1].authorName").value("Alex K."))
                .andExpect(jsonPath("$[2].authorName").value("James L."))
                .andExpect(jsonPath("$[3].authorName").value("Mooen K."));
    }
}
