package com.ofss.Controller;

import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.ofss.Entity.Customer;
import com.ofss.Service.CustomerService;

@RestController
@RequestMapping("/customers")
public class CustomerController {

    @Autowired
    private CustomerService customerService;

    // POST: Add a new customer
    @PostMapping
    public ResponseEntity<Object> addCustomer(@RequestBody Customer newCustomer) {
        return customerService.addCustomer(newCustomer);
    }

    // GET: Get all customers
    @GetMapping
    public List<Customer> getAllCustomers() {
        return customerService.getAllCustomers();
    }

    // GET: Get customer by ID
    @GetMapping("/{id}")
    public ResponseEntity<Customer> getCustomerById(@PathVariable int id) {
        return customerService.getCustomerById(id);
    }

    // DELETE: Delete customer by ID
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteCustomer(@PathVariable int id) {
        return customerService.deleteCustomer(id);
    }

    // PATCH: Update part of customer
    @PatchMapping("/{id}")
    public ResponseEntity<String> patchCustomer(@PathVariable int id, @RequestBody Map<String, Object> updates) {
        return customerService.patchCustomer(id, updates);
    }

    // PUT: Replace customer
    @PutMapping("/{id}")
    public ResponseEntity<String> updateCustomer(@PathVariable int id, @RequestBody Customer updatedCustomer) {
        return customerService.updateCustomer(id, updatedCustomer);
    }
}
