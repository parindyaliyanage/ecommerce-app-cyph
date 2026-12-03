package com.shopco.dto;

import java.math.BigDecimal;

public record PriceRange(BigDecimal min, BigDecimal max) {
}
