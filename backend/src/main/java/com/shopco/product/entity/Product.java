package com.shopco.product.entity;

import com.shopco.catalog.entity.Category;
import com.shopco.catalog.entity.Color;
import com.shopco.catalog.entity.DressStyle;
import com.shopco.catalog.entity.Size;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.JoinTable;
import jakarta.persistence.ManyToMany;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;
import jakarta.persistence.OrderBy;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.ArrayList;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Set;

@Entity
@Table(name = "products")
@Getter
@Setter
@NoArgsConstructor
public class Product {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;

    private String slug;

    private String description;

    private String details;

    private BigDecimal price;

    // Null when the product is not on sale
    private BigDecimal originalPrice;

    private BigDecimal rating;

    private int reviewCount;

    private int soldCount;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "category_id")
    private Category category;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "dress_style_id")
    private DressStyle dressStyle;

    @OneToMany(mappedBy = "product")
    @OrderBy("sortOrder")
    private List<ProductImage> images = new ArrayList<>();

    @ManyToMany
    @JoinTable(
            name = "product_colors",
            joinColumns = @JoinColumn(name = "product_id"),
            inverseJoinColumns = @JoinColumn(name = "color_id"))
    @OrderBy("id")
    private Set<Color> colors = new LinkedHashSet<>();

    @ManyToMany
    @JoinTable(
            name = "product_sizes",
            joinColumns = @JoinColumn(name = "product_id"),
            inverseJoinColumns = @JoinColumn(name = "size_id"))
    @OrderBy("sortOrder")
    private Set<Size> sizes = new LinkedHashSet<>();

    // Filled by the database default, never written by the application
    @Column(insertable = false, updatable = false)
    private Instant createdAt;
}
