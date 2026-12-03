package com.shopco.repository;

import com.shopco.entity.DressStyle;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface DressStyleRepository extends JpaRepository<DressStyle, Long> {

    List<DressStyle> findAllByOrderByIdAsc();
}
