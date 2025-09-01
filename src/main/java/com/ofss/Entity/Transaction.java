package com.ofss.Entity;

import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
@Table(name = "transactions")
public class Transaction {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long txnId;

	@ManyToOne
	@JoinColumn(name = "cust_id", nullable = false)
	private Customer customer;

	@ManyToOne
	@JoinColumn(name = "stock_id", nullable = false)
	private Stock stock;

	@Column(name = "txn_price", nullable = false)
	private Double txnPrice;

	@Column(name = "txn_type", nullable = false)
	private String txnType; // "buy" or "sell"

	@Column(name = "qty", nullable = false)
	private Integer qty;

	@Column(name = "txn_date", nullable = false)
	private LocalDate txnDate;

	// Constructors
	public Transaction() {
	}

	public Transaction(Customer customer, Stock stock, Double txnPrice, String txnType, Integer qty,
			LocalDate txnDate) {
		this.customer = customer;
		this.stock = stock;
		this.txnPrice = txnPrice;
		this.txnType = txnType;
		this.qty = qty;
		this.txnDate = txnDate;
	}

	// Getters and Setters
	public Long getTxnId() {
		return txnId;
	}

	public void setTxnId(Long txnId) {
		this.txnId = txnId;
	}

	public Customer getCustomer() {
		return customer;
	}

	public void setCustomer(Customer customer) {
		this.customer = customer;
	}

	public Stock getStock() {
		return stock;
	}

	public void setStock(Stock stock) {
		this.stock = stock;
	}

	public Double getTxnPrice() {
		return txnPrice;
	}

	public void setTxnPrice(Double txnPrice) {
		this.txnPrice = txnPrice;
	}

	public String getTxnType() {
		return txnType;
	}

	public void setTxnType(String txnType) {
		this.txnType = txnType;
	}

	public Integer getQty() {
		return qty;
	}

	public void setQty(Integer qty) {
		this.qty = qty;
	}

	public LocalDate getTxnDate() {
		return txnDate;
	}

	public void setTxnDate(LocalDate txnDate) {
		this.txnDate = txnDate;
	}
}
