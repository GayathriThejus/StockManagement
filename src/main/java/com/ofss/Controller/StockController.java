package com.ofss.Controller;

import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.ofss.Entity.Stock;
import com.ofss.Service.StockService;

@RestController
@RequestMapping("/stocks")
public class StockController {

    @Autowired
    private StockService ss;

    // Add a new stock
    @PostMapping
    public ResponseEntity<Object> addAStock(@RequestBody Stock newStock) {
        return ss.addAStock(newStock);
    }

    // Get all stocks
    @GetMapping
    public List<Stock> getAllStocks() {
        return ss.getAllStocks();
    }

    // Get stock by ID
    @GetMapping("/{id}")
    public ResponseEntity<Stock> getStockById(@PathVariable int id) {
        return ss.getStockById(id);
    }

    // Delete stock by ID
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteStockById(@PathVariable int id) {
        return ss.deleteStockById(id);
    }

    // Patch stock name
    @PatchMapping("/{id}")
    public ResponseEntity<String> patchStockName(@PathVariable int id, @RequestBody Map<String, String> updates) {
        return ss.patchStockName(id, updates);
    }

    // Replace entire stock
    @PutMapping("/{id}")
    public ResponseEntity<String> updateStock(@PathVariable int id, @RequestBody Stock updatedStock) {
        return ss.updateStock(id, updatedStock);
    }
}


