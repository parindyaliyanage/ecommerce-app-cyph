package com.shopco.review.service;

import com.shopco.common.dto.PageResponse;
import com.shopco.review.dto.CreateReviewRequest;
import com.shopco.review.dto.ReviewDto;
import com.shopco.review.dto.ReviewSort;

import java.util.List;

public interface ReviewService {

    PageResponse<ReviewDto> findProductReviews(String slug, ReviewSort sort, int page, int size);

    /**
     * The newest five-star reviews, shown on the home page.
     */
    List<ReviewDto> findFeaturedReviews();

    /**
     * Saves the review and updates the product's rating and review count.
     */
    ReviewDto createReview(String slug, CreateReviewRequest request);
}
