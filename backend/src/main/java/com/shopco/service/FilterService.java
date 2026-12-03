package com.shopco.service;

import com.shopco.dto.FilterOptionsDto;
import com.shopco.mapper.ProductMapper;
import com.shopco.repository.CategoryRepository;
import com.shopco.repository.ColorRepository;
import com.shopco.repository.DressStyleRepository;
import com.shopco.repository.ProductRepository;
import com.shopco.repository.SizeRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class FilterService {

    private final CategoryRepository categoryRepository;
    private final DressStyleRepository dressStyleRepository;
    private final ColorRepository colorRepository;
    private final SizeRepository sizeRepository;
    private final ProductRepository productRepository;
    private final ProductMapper productMapper;

    public FilterOptionsDto getFilterOptions() {
        return new FilterOptionsDto(
                categoryRepository.findAllByOrderByIdAsc().stream().map(productMapper::toDto).toList(),
                dressStyleRepository.findAllByOrderByIdAsc().stream().map(productMapper::toDto).toList(),
                colorRepository.findAllByOrderByIdAsc().stream().map(productMapper::toDto).toList(),
                sizeRepository.findAllByOrderBySortOrderAsc().stream().map(productMapper::toDto).toList(),
                productRepository.findPriceRange());
    }
}
