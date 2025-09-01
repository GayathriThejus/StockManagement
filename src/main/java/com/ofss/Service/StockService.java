package com.ofss.Service;

import java.util.List;
import java.util.Map;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import com.ofss.Entity.Stock;
import com.ofss.Repository.StockRepository;

@Service
public class StockService {

    @Autowired
    private StockRepository stockRepository;

    // Add a new stock
    public ResponseEntity<Object> addAStock(Stock newStock) {
        return ResponseEntity.status(201).body(stockRepository.save(newStock));
    }

    // Get all stocks
    public List<Stock> getAllStocks() {
        return stockRepository.findAll();
    }

    // Get stock by ID
    public ResponseEntity<Stock> getStockById(int id) {
        Optional<Stock> stock = stockRepository.findById(id);
        return stock.map(ResponseEntity::ok)
                    .orElse(ResponseEntity.notFound().build());
    }

    // Delete stock by ID
    public ResponseEntity<Void> deleteStockById(int id) {
        if (stockRepository.existsById(id)) {
            stockRepository.deleteById(id);
            return ResponseEntity.noContent().build();
        } else {
            return ResponseEntity.notFound().build();
        }
    }

    // Patch stock name
    public ResponseEntity<String> patchStockName(int id, Map<String, String> updates) {
        Optional<Stock> optionalStock = stockRepository.findById(id);
        if (optionalStock.isPresent()) {
            Stock stock = optionalStock.get();
            if (updates.containsKey("stockName")) {
                stock.setStockName(updates.get("stockName"));
            }
            stockRepository.save(stock);
            return ResponseEntity.ok("Stock updated");
        } else {
            return ResponseEntity.notFound().build();
        }
    }

    // Replace entire stock
    public ResponseEntity<String> updateStock(int id, Stock updatedStock) {
        if (stockRepository.existsById(id)) {
            updatedStock.setStockId(id);
            stockRepository.save(updatedStock);
            return ResponseEntity.ok("Stock replaced");
        } else {
            return ResponseEntity.notFound().build();
        }
    }
}
