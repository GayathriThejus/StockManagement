package com.ofss.Repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.ofss.Entity.Stock;

@Repository
public interface StockRepository extends JpaRepository<Stock, Integer> {
}
