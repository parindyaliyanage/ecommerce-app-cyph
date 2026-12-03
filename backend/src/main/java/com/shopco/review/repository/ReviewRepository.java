package com.shopco.review.repository;

import com.shopco.review.entity.Review;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.math.BigDecimal;
import java.util.List;

public interface ReviewRepository extends JpaRepository<Review, Long> {

    Page<Review> findByProductId(Long productId, Pageable pageable);

    // "Our Happy Customers" on the home page: the newest reviews with the given rating
    List<Review> findTop6ByRatingOrderByCreatedAtDescIdDesc(BigDecimal rating);

    @Query("select avg(r.rating) from Review r where r.product.id = :productId")
    BigDecimal averageRatingForProduct(Long productId);

    long countByProductId(Long productId);
}
