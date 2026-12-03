package com.shopco.review.controller;

import com.shopco.common.dto.PageResponse;
import com.shopco.review.dto.CreateReviewRequest;
import com.shopco.review.dto.ReviewDto;
import com.shopco.review.dto.ReviewSort;
import com.shopco.review.service.ReviewService;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
public class ReviewController {

    private final ReviewService reviewService;

    // "Rating & Reviews" tab, with the sort dropdown and "Load More Reviews"
    @GetMapping("/products/{slug}/reviews")
    public PageResponse<ReviewDto> getProductReviews(
            @PathVariable String slug,
            @RequestParam(defaultValue = "LATEST") ReviewSort sort,
            @RequestParam(defaultValue = "0") @Min(0) int page,
            @RequestParam(defaultValue = "6") @Min(1) @Max(50) int size) {
        return reviewService.findProductReviews(slug, sort, page, size);
    }

    // "Write a Review" button
    @PostMapping("/products/{slug}/reviews")
    @ResponseStatus(HttpStatus.CREATED)
    public ReviewDto createReview(@PathVariable String slug, @Valid @RequestBody CreateReviewRequest request) {
        return reviewService.createReview(slug, request);
    }

    // "Our Happy Customers" slider on the home page
    @GetMapping("/reviews/featured")
    public List<ReviewDto> getFeaturedReviews() {
        return reviewService.findFeaturedReviews();
    }
}
