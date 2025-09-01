package com.ofss.Controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.ofss.Entity.Transaction;
import com.ofss.Service.TransactionService;

import java.util.List;

@RestController
@RequestMapping("/transactions")
public class TransactionController {

    @Autowired
    private TransactionService transactionService;

    @GetMapping
    public List<Transaction> getAllTransactions() {
        return transactionService.getAllTransactions();
    }

    @GetMapping("/{id}")
    public Transaction getTransactionById(@PathVariable Long id) {
        return transactionService.getTransactionById(id);
    }

    @PostMapping
    public Transaction createTransaction(@RequestBody Transaction transaction) {
        return transactionService.createTransaction(transaction);
    }

    @GetMapping("/customer/{custId}")
    public List<Transaction> getTransactionsByCustomer(@PathVariable int custId) {
        return transactionService.getTransactionsByCustomer(custId);
    }

    @GetMapping("/stock/{stockId}")
    public List<Transaction> getTransactionsByStock(@PathVariable int stockId) {
        return transactionService.getTransactionsByStock(stockId);
    }
}
