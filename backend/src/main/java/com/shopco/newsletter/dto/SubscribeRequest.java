package com.shopco.newsletter.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

/**
 * Body of POST /api/newsletter/subscriptions ("Subscribe to Newsletter").
 */
public record SubscribeRequest(@NotBlank @Email @Size(max = 255) String email) {

    // Removes spaces around a pasted email before it is validated
    public SubscribeRequest {
        email = email != null ? email.trim() : null;
    }
}
