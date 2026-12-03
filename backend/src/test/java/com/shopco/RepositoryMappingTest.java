package com.shopco;

import com.shopco.cart.repository.PromoCodeRepository;
import com.shopco.catalog.entity.Color;
import com.shopco.catalog.entity.Size;
import com.shopco.catalog.repository.SizeRepository;
import com.shopco.product.entity.Product;
import com.shopco.product.repository.ProductRepository;
import com.shopco.review.repository.ReviewRepository;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.data.domain.PageRequest;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;

import static org.assertj.core.api.Assertions.assertThat;

/**
 * Checks that the entities read the seeded data correctly from PostgreSQL.
 */
@SpringBootTest
@ActiveProfiles("test")
@Transactional
class RepositoryMappingTest {

    @Autowired
    private ProductRepository productRepository;

    @Autowired
    private ReviewRepository reviewRepository;

    @Autowired
    private SizeRepository sizeRepository;

    @Autowired
    private PromoCodeRepository promoCodeRepository;

    @Test
    void loadsProductWithRelations() {
        Product product = productRepository.findBySlug("one-life-graphic-t-shirt").orElseThrow();

        assertThat(product.getPrice()).isEqualByComparingTo("260.00");
        assertThat(product.getOriginalPrice()).isEqualByComparingTo("433.00");
        assertThat(product.getRating()).isEqualByComparingTo(new BigDecimal("4.5"));
        assertThat(product.getCategory().getName()).isEqualTo("T-shirts");
        assertThat(product.getDressStyle().getName()).isEqualTo("Casual");
        assertThat(product.getImages()).hasSize(3);
        assertThat(product.getColors()).extracting(Color::getName).containsExactly("Olive", "Forest", "Navy");
        assertThat(product.getSizes()).extracting(Size::getName).containsExactly("Small", "Medium", "Large", "X-Large");
    }

    @Test
    void loadsReviewsPageForProduct() {
        Product product = productRepository.findBySlug("one-life-graphic-t-shirt").orElseThrow();

        var page = reviewRepository.findByProductId(product.getId(), PageRequest.of(0, 6));

        assertThat(page.getTotalElements()).isEqualTo(12);
        assertThat(page.getContent()).hasSize(6);
    }

    @Test
    void returnsSizesInNaturalOrder() {
        assertThat(sizeRepository.findAllByOrderBySortOrderAsc())
                .extracting(Size::getName)
                .startsWith("XX-Small", "X-Small", "Small");
    }

    @Test
    void findsActivePromoCodeIgnoringCase() {
        assertThat(promoCodeRepository.findByCodeIgnoreCaseAndActiveTrue("save20")).isPresent();
        assertThat(promoCodeRepository.findByCodeIgnoreCaseAndActiveTrue("UNKNOWN")).isEmpty();
    }
}
