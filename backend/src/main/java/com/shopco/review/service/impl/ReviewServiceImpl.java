package com.shopco.review.service.impl;

import com.shopco.common.dto.PageResponse;
import com.shopco.common.exception.ResourceNotFoundException;
import com.shopco.product.entity.Product;
import com.shopco.product.repository.ProductRepository;
import com.shopco.review.dto.CreateReviewRequest;
import com.shopco.review.dto.ReviewDto;
import com.shopco.review.dto.ReviewSort;
import com.shopco.review.entity.Review;
import com.shopco.review.mapper.ReviewMapper;
import com.shopco.review.repository.ReviewRepository;
import com.shopco.review.service.ReviewService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class ReviewServiceImpl implements ReviewService {

    private static final BigDecimal FEATURED_RATING = new BigDecimal("5.0");

    private final ReviewRepository reviewRepository;
    private final ProductRepository productRepository;
    private final ReviewMapper reviewMapper;

    @Override
    public PageResponse<ReviewDto> findProductReviews(String slug, ReviewSort sort, int page, int size) {
        Product product = getProduct(slug);
        var reviews = reviewRepository.findByProductId(product.getId(), PageRequest.of(page, size, sort.toSort()));
        return PageResponse.of(reviews, reviewMapper::toDto);
    }

    @Override
    public List<ReviewDto> findFeaturedReviews() {
        return reviewRepository.findTop6ByRatingOrderByCreatedAtDescIdDesc(FEATURED_RATING).stream()
                .map(reviewMapper::toDto)
                .toList();
    }

    // Saves the review and refreshes the product's rating and review count in the same transaction
    @Override
    @Transactional
    public ReviewDto createReview(String slug, CreateReviewRequest request) {
        Product product = getProduct(slug);

        Review review = new Review();
        review.setProduct(product);
        review.setAuthorName(request.authorName().trim());
        review.setRating(BigDecimal.valueOf(request.rating()));
        review.setComment(request.comment().trim());
        // Only reviews linked to a real purchase would be verified; there are no orders in this app
        review.setVerified(false);
        Review saved = reviewRepository.saveAndFlush(review);

        updateProductRating(product);
        return reviewMapper.toDto(saved);
    }

    private void updateProductRating(Product product) {
        BigDecimal average = reviewRepository.averageRatingForProduct(product.getId());
        product.setRating(average.setScale(1, RoundingMode.HALF_UP));
        product.setReviewCount((int) reviewRepository.countByProductId(product.getId()));
    }

    private Product getProduct(String slug) {
        return productRepository.findBySlug(slug)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found: " + slug));
    }
}
