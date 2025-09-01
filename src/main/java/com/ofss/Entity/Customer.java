package com.ofss.Entity;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "CUSTOMERS")
public class Customer {
	@Id
	private int custId;
	private String firstName;
	private String lastName;
	private long phoneNumber;
	private String city;
	private String emailId;

	// Default constructor
	public Customer() {
	}

	// Parameterized constructor
	public Customer(int custId, String firstName, String lastName, long phoneNumber, String city, String emailId) {
		this.custId = custId;
		this.firstName = firstName;
		this.lastName = lastName;
		this.phoneNumber = phoneNumber;
		this.emailId = emailId;
		this.city = city;
	}

	// Getters and Setters
	public int getcustId() {
		return custId;
	}

	public void setcustId(int custId) {
		this.custId = custId;
	}

	public String getFirstName() {
		return firstName;
	}

	public void setFirstName(String firstName) {
		this.firstName = firstName;
	}

	public String getLastName() {
		return lastName;
	}

	public void setLastName(String lastName) {
		this.lastName = lastName;
	}

	public long getPhoneNumber() {
		return phoneNumber;
	}

	public void setPhoneNumber(long phoneNumber) {
		this.phoneNumber = phoneNumber;
	}

	public String getEmailId() {
		return emailId;
	}

	public void setEmailId(String emailId) {
		this.emailId = emailId;
	}

	public int getCustomerId() {
		return custId;
	}

	public void setCustomerId(int custId) {
		this.custId = custId;
	}

	public String getCity() {
		return city;
	}

	public void setCity(String city) {
		this.city = city;
	}

}