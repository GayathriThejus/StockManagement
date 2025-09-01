package com.ofss.Service;


import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.ofss.Entity.Transaction;
import com.ofss.Repository.TransactionRepository;

import java.util.List;

@Service
public class TransactionService {

    @Autowired
    private TransactionRepository transactionRepository;

    public List<Transaction> getAllTransactions() {
        return transactionRepository.findAll();
    }

    public Transaction getTransactionById(Long id) {
        return transactionRepository.findById(id).orElse(null);
    }

    public Transaction createTransaction(Transaction transaction) {
        return transactionRepository.save(transaction);
    }

    public List<Transaction> getTransactionsByCustomer(int custId) {
        return transactionRepository.findByCustomerCustId(custId);
    }

    public List<Transaction> getTransactionsByStock(int stockId) {
        return transactionRepository.findByStockStockId(stockId);
    }
}
