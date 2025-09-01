package com.ofss.Entity;

import java.sql.Date;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "STOCKS")
public class Stock {
	@Id
	private int stockId;
	private String stockName;
	private double stockPrice;
	private int stockVolume;
	private double listingPrice;
	private String listedExchange;
	private Date listedDate;

	public Stock() {
		super();
	}

	public Stock(int stockId, String stockName, double stockPrice, int stockVolume, double listingPrice,
			Date listedDate, String listedExchange) {
		this.stockId = stockId;
		this.stockName = stockName;
		this.stockPrice = stockPrice;
		this.stockVolume = stockVolume;
		this.listingPrice = listingPrice;
		this.listedDate = listedDate;
		this.listedExchange = listedExchange;
	}

	public int getStockId() {
		return stockId;
	}

	public void setStockId(int stockId) {
		this.stockId = stockId;
	}

	public String getStockName() {
		return stockName;
	}

	public void setStockName(String stockName) {
		this.stockName = stockName;
	}

	public double getStockPrice() {
		return stockPrice;
	}

	public void setStockPrice(double stockPrice) {
		this.stockPrice = stockPrice;
	}

	public String getlistedExchange() {
		return listedExchange;
	}

	public void setlistedExchange(String listedExchange) {
		this.listedExchange = listedExchange;
	}

	public double getListingPrice() {
		return listingPrice;
	}

	public void setListingPrice(double listingPrice) {
		this.listingPrice = listingPrice;
	}

	public Date getListedDate() {
		return listedDate;
	}

	public void setListedDate(Date listedDate) {
		this.listedDate = listedDate;
	}

	public int getStockVolume() {
		return stockVolume;
	}

	public void setStockVolume(int stockVolume) {
		this.stockVolume = stockVolume;
	}

}