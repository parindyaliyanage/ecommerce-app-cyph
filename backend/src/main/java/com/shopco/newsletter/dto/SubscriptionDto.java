package com.shopco.newsletter.dto;

import java.time.Instant;

public record SubscriptionDto(Long id, String email, Instant subscribedAt) {
}
