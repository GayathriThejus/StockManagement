package com.ofss.Service;

import java.util.List;
import java.util.Map;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import com.ofss.Entity.Customer;
import com.ofss.Repository.CustomerRepository;

@Service
public class CustomerService {

    @Autowired
    private CustomerRepository customerRepository;

    public ResponseEntity<Object> addCustomer(Customer customer) {
        customerRepository.save(customer);
        return ResponseEntity.ok("Customer added");
    }

    public List<Customer> getAllCustomers() {
        return customerRepository.findAll();
    }

    public ResponseEntity<Customer> getCustomerById(int id) {
        Optional<Customer> customer = customerRepository.findById(id);
        return customer.map(ResponseEntity::ok)
                       .orElse(ResponseEntity.notFound().build());
    }

    public ResponseEntity<Void> deleteCustomer(int id) {
        if (customerRepository.existsById(id)) {
            customerRepository.deleteById(id);
            return ResponseEntity.noContent().build();
        } else {
            return ResponseEntity.notFound().build();
        }
    }

    public ResponseEntity<String> patchCustomer(int id, Map<String, Object> updates) {
        Optional<Customer> optionalCustomer = customerRepository.findById(id);
        if (optionalCustomer.isPresent()) {
            Customer customer = optionalCustomer.get();

            if (updates.containsKey("firstName")) {
                customer.setFirstName((String) updates.get("firstName"));
            }
            if (updates.containsKey("lastName")) {
                customer.setLastName((String) updates.get("lastName"));
            }
            if (updates.containsKey("emailId")) {
                customer.setEmailId((String) updates.get("emailId"));
            }
            if (updates.containsKey("phoneNumber")) {
                customer.setPhoneNumber(Long.parseLong(updates.get("phoneNumber").toString()));
            }

            customerRepository.save(customer);
            return ResponseEntity.ok("Customer updated");
        } else {
            return ResponseEntity.notFound().build();
        }
    }

    public ResponseEntity<String> updateCustomer(int id, Customer updatedCustomer) {
        if (customerRepository.existsById(id)) {
            updatedCustomer.setCustomerId(id);
            customerRepository.save(updatedCustomer);
            return ResponseEntity.ok("Customer replaced");
        } else {
            return ResponseEntity.notFound().build();
        }
    }
}
