package com.shopco.catalog.repository;

import com.shopco.catalog.entity.Size;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface SizeRepository extends JpaRepository<Size, Long> {

    List<Size> findAllByOrderBySortOrderAsc();
}
