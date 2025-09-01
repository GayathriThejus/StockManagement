package com.ofss.Repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.ofss.Entity.Transaction;

import java.util.List;

public interface TransactionRepository extends JpaRepository<Transaction, Long> {
    List<Transaction> findByCustomerCustId(int custId);
    List<Transaction> findByStockStockId(int stockId);
}
