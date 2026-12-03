package com.shopco.product.repository;

import com.shopco.product.entity.Product;
import jakarta.persistence.criteria.Join;
import org.springframework.data.jpa.domain.Specification;

import java.math.BigDecimal;
import java.util.List;

/**
 * Reusable WHERE conditions for products. The service combines only the
 * ones the user selected, so one query supports every filter combination.
 */
public final class ProductSpecifications {

    private ProductSpecifications() {
    }

    public static Specification<Product> nameContains(String search) {
        return (root, query, cb) -> cb.like(cb.lower(root.get("name")), "%" + search.toLowerCase() + "%");
    }

    public static Specification<Product> inCategory(String categorySlug) {
        return (root, query, cb) -> cb.equal(root.get("category").get("slug"), categorySlug);
    }

    public static Specification<Product> hasDressStyle(String styleSlug) {
        return (root, query, cb) -> cb.equal(root.get("dressStyle").get("slug"), styleSlug);
    }

    // Matches products available in at least one of the given colors
    public static Specification<Product> hasAnyColor(List<String> colorNames) {
        return (root, query, cb) -> {
            Join<Object, Object> colors = root.join("colors");
            // A product with two matching colors would otherwise be returned twice
            query.distinct(true);
            return colors.get("name").in(colorNames);
        };
    }

    // Matches products available in at least one of the given sizes
    public static Specification<Product> hasAnySize(List<String> sizeNames) {
        return (root, query, cb) -> {
            Join<Object, Object> sizes = root.join("sizes");
            query.distinct(true);
            return sizes.get("name").in(sizeNames);
        };
    }

    public static Specification<Product> priceAtLeast(BigDecimal minPrice) {
        return (root, query, cb) -> cb.greaterThanOrEqualTo(root.get("price"), minPrice);
    }

    public static Specification<Product> priceAtMost(BigDecimal maxPrice) {
        return (root, query, cb) -> cb.lessThanOrEqualTo(root.get("price"), maxPrice);
    }

    public static Specification<Product> onSale() {
        return (root, query, cb) -> cb.isNotNull(root.get("originalPrice"));
    }
}
