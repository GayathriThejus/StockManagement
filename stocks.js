/**
 * @license
 * Copyright (c) 2014, 2025, Oracle and/or its affiliates.
 * Licensed under The Universal Permissive License (UPL), Version 1.0
 * as shown at https://oss.oracle.com/licenses/upl/
 * @ignore
 */
/*
 * Your dashboard ViewModel code goes here
 */
define(['../accUtils', 'knockout'],
  function (accUtils, ko) {
    function StockViewModel() {
      var self = this;
      self.name = ko.observable("Gayathri")
      self.stocks = ko.observableArray([])

      self.newStockName = ko.observable('');
      self.newStockPrice = ko.observable('');
      self.newStockVolume = ko.observable('');
      self.newListingPrice = ko.observable('');
      self.newListedExchange = ko.observable('');
      self.newListedDate = ko.observable('');
      self.lastStockId = ko.observable(0);

      self.editingStockId = ko.observable(null);
      self.showStockForm = ko.observable(false);
      self.isEditMode = ko.observable(false);

      self.clearForm = function () {
        self.newStockName('');
        self.newStockPrice('');
        self.newStockVolume('');
        self.newListingPrice('');
        self.newListedExchange('');
        self.newListedDate('');
      }
      self.saveStock = function () {
        // Your existing addStocks() logic here
        self.addStocks();  // Call actual POST logic
        self.showStockForm(false); // Hide form after submission
      };

      self.addStocks = function () {

        const newStock = {
          stockName: self.newStockName(),
          stockPrice: parseFloat(self.newStockPrice()),
          stockVolume: parseInt(self.newStockVolume(), 10),
          listingPrice: parseFloat(self.newListingPrice()),
          listedExchange: self.newListedExchange(),
          listedDate: self.newListedDate()
        };

        if (!newStock.stockName || isNaN(newStock.stockPrice)) {
          alert("Please enter valid stock details.");
          return;
        }

        fetch('http://localhost:8081/stocks', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(newStock)
        })
          .then(response => {
            if (!response.ok) throw new Error("Failed to add stock");
            return response.json();
          })
          .then(data => {
            alert("Stock added successfully");
            self.listStocks(); // Refresh the list
            // Clear inputs
            self.clearForm();

          })
          .catch(error => {
            console.error("Error adding stock:", error);
            alert("Error adding stock");
          });
      };

      this.deleteStocks = function (stockId) {
        if (!stockId) {
          alert("No stock selected for deletion.");
          return;
        }

        fetch(`http://localhost:8081/stocks/${stockId}`, {
          method: 'DELETE'
        })
          .then(response => {
            if (!response.ok) throw new Error("Failed to delete stock");
            alert("Stock deleted successfully");
            self.listStocks(); // Refresh the list
          })
          .catch(error => {
            console.error("Error deleting stock:", error);
            alert("Error deleting stock");
          });
      };

      this.listStocks = function () {
        fetch('http://localhost:8081/stocks')
          .then(response => {
            if (!response.ok) throw new Error("Network response error");
            return response.json();
          })
          .then(data => {
            console.log("Fetched stocks:", data);
            self.stocks(data);
          })
          .catch(error => {
            console.error(error);
          })
      }

      self.editStock = function (stock) {
        self.editingStockId(stock.stockId); // Save the ID
        self.newStockName(stock.stockName);
        self.newStockPrice(stock.stockPrice);
        self.newStockVolume(stock.stockVolume);
        self.newListingPrice(stock.listingPrice);
        self.newListedExchange(stock.listedExchange);
        self.newListedDate(stock.listedDate);
        self.showStockForm(true);
      };

      self.updateStocks = function () {
        alert("Updating stock");

        const updatedStock = {
          stockId: self.editingStockId(), // ID of the stock you're updating
          stockName: self.newStockName(),
          stockPrice: parseFloat(self.newStockPrice()),
          stockVolume: parseInt(self.newStockVolume(), 10),
          listingPrice: parseFloat(self.newListingPrice()),
          listedExchange: self.newListedExchange(),
          listedDate: self.newListedDate()
        };

        if (!updatedStock.stockId || !updatedStock.stockName || isNaN(updatedStock.stockPrice)) {
          alert("Please enter valid stock details.");
          return;
        }
        console.log(updatedStock.stockId)
        fetch(`http://localhost:8081/stocks/${updatedStock.stockId}`, {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(updatedStock)
        })
          .then(response => {
            if (!response.ok) throw new Error("Failed to update stock");
            console.log(response)
            return response.text();
          })
          .then(data => {
            alert("Stock updated successfully");
            self.listStocks();
            self.clearForm();
          })
          .catch(error => {
            console.error("Error updating stock:", error);

          });
      };



      this.connected = () => {
        accUtils.announce('Dashboard page loaded.', 'assertive');
        document.title = "Dashboard";
        self.listStocks();
      };
    }
    return StockViewModel;
  }
);
