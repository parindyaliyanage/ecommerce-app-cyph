package com.shopco.newsletter.service;

import com.shopco.newsletter.dto.SubscriptionDto;

public interface NewsletterService {

    /**
     * @throws com.shopco.common.exception.ConflictException if the email is already subscribed
     */
    SubscriptionDto subscribe(String email);
}
