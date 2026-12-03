package com.shopco.newsletter.service.impl;

import com.shopco.common.exception.ConflictException;
import com.shopco.newsletter.dto.SubscriptionDto;
import com.shopco.newsletter.entity.NewsletterSubscriber;
import com.shopco.newsletter.repository.NewsletterSubscriberRepository;
import com.shopco.newsletter.service.NewsletterService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Locale;

@Service
@RequiredArgsConstructor
@Transactional
public class NewsletterServiceImpl implements NewsletterService {

    private final NewsletterSubscriberRepository subscriberRepository;

    @Override
    public SubscriptionDto subscribe(String email) {
        // Stored in lower case so "John@Mail.com" and "john@mail.com" are the same subscriber
        String normalizedEmail = email.toLowerCase(Locale.ROOT);

        if (subscriberRepository.existsByEmailIgnoreCase(normalizedEmail)) {
            throw new ConflictException("This email is already subscribed");
        }

        NewsletterSubscriber subscriber = new NewsletterSubscriber();
        subscriber.setEmail(normalizedEmail);
        NewsletterSubscriber saved = subscriberRepository.save(subscriber);

        return new SubscriptionDto(saved.getId(), saved.getEmail(), saved.getCreatedAt());
    }
}
