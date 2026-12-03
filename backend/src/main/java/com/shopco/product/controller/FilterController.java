package com.shopco.product.controller;

import com.shopco.product.dto.FilterOptionsDto;
import com.shopco.product.service.FilterService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/filters")
@RequiredArgsConstructor
public class FilterController {

    private final FilterService filterService;

    // Categories, dress styles, colors, sizes and price range for the sidebar and home page
    @GetMapping
    public FilterOptionsDto getFilterOptions() {
        return filterService.getFilterOptions();
    }
}
