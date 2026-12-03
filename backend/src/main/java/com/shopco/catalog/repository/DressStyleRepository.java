package com.shopco.catalog.repository;

import com.shopco.catalog.entity.DressStyle;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface DressStyleRepository extends JpaRepository<DressStyle, Long> {

    List<DressStyle> findAllByOrderByIdAsc();
}
