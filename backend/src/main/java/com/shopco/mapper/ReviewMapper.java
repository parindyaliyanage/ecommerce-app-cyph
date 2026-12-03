package com.shopco.mapper;

import com.shopco.dto.ReviewDto;
import com.shopco.entity.Review;
import org.springframework.stereotype.Component;

@Component
public class ReviewMapper {

    public ReviewDto toDto(Review review) {
        return new ReviewDto(
                review.getId(),
                review.getAuthorName(),
                review.getRating(),
                review.getComment(),
                review.isVerified(),
                review.getCreatedAt());
    }
}
