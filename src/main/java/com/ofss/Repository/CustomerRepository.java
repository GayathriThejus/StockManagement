package com.ofss.Repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.ofss.Entity.Customer;

public interface CustomerRepository extends JpaRepository<Customer, Integer> {
}
