package com.shopco.repository;

import com.shopco.dto.PriceRange;
import com.shopco.entity.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.jpa.repository.Query;

import java.util.List;
import java.util.Optional;

// JpaSpecificationExecutor lets the category page combine any number of filters at runtime
public interface ProductRepository extends JpaRepository<Product, Long>, JpaSpecificationExecutor<Product> {

    Optional<Product> findBySlug(String slug);

    // "You might also like": best sellers from the same category, excluding the current product
    List<Product> findTop4ByCategoryIdAndIdNotOrderBySoldCountDesc(Long categoryId, Long excludedProductId);

    // Lowest and highest price, used for the price slider
    @Query("select new com.shopco.dto.PriceRange(min(p.price), max(p.price)) from Product p")
    PriceRange findPriceRange();
}
