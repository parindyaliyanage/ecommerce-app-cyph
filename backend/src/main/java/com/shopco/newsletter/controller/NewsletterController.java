package com.shopco.newsletter.controller;

import com.shopco.newsletter.dto.SubscribeRequest;
import com.shopco.newsletter.dto.SubscriptionDto;
import com.shopco.newsletter.service.NewsletterService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/newsletter")
@RequiredArgsConstructor
public class NewsletterController {

    private final NewsletterService newsletterService;

    // "Stay up to date about our latest offers" banner shown on every page
    @PostMapping("/subscriptions")
    @ResponseStatus(HttpStatus.CREATED)
    public SubscriptionDto subscribe(@Valid @RequestBody SubscribeRequest request) {
        return newsletterService.subscribe(request.email());
    }
}
