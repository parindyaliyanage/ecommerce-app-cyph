package com.shopco.dto;

import java.math.BigDecimal;
import java.time.Instant;

public record ReviewDto(
        Long id,
        String authorName,
        BigDecimal rating,
        String comment,
        boolean verified,
        Instant createdAt) {
}
