/**
 * @license
 * Copyright (c) 2014, 2025, Oracle and/or its affiliates.
 * Licensed under The Universal Permissive License (UPL), Version 1.0
 * as shown at https://oss.oracle.com/licenses/upl/
 * @ignore
 */
/*
 * Your customer ViewModel code goes here
 */
define(['../accUtils', 'knockout'],
  function (accUtils, ko) {
    function CustomerViewModel() {
      var self = this;
      self.customers = ko.observableArray([]);
      self.showAddForm = ko.observable(false);
      self.editingCustomerId = ko.observable(null);

      self.firstName = ko.observable('');
      self.lastName = ko.observable('');
      self.phoneNumber = ko.observable('');
      self.city = ko.observable('');
      self.emailId = ko.observable('');

      // Below are a set of the ViewModel methods invoked by the oj-module component.
      // Please reference the oj-module jsDoc for additional information.

      /**
       * Optional ViewModel method invoked after the View is inserted into the
       * document DOM.  The application can put logic that requires the DOM being
       * attached here.
       * This method might be called multiple times - after the View is created
       * and inserted into the DOM and after the View is reconnected
       * after being disconnected.
       */
      this.clearForm = () => {
        self.firstName('');
        self.lastName('');
        self.phoneNumber('');
        self.city('');
        self.emailId('');
      };

      self.editCustomer = function (customer) {
        self.editingCustomerId(customer.custId); // Track the customer being edited
        self.firstName(customer.firstName);
        self.lastName(customer.lastName);
        self.phoneNumber(customer.phoneNumber);
        self.city(customer.city);
        self.emailId(customer.emailId);
        self.showAddForm(true); // Open the form
      };

      this.connected = () => {
        accUtils.announce('Customers page loaded.', 'assertive');
        document.title = "Customers";
        // Implement further logic if needed
      };
      this.addCustomer = function () {
        self.showAddForm(true);
        const payload = {
          firstName: self.firstName(),
          lastName: self.lastName(),
          phoneNumber: self.phoneNumber(),
          city: self.city(),
          emailId: self.emailId()
        };

        fetch('http://localhost:8081/customers', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(payload)
        })
          .then(async response => {
            const text = await response.text();
            if (!response.ok) {
              console.error('Server response:', response.status, text);
              throw new Error(`Failed to add customer: ${text}`);
            }
            return text;
          })
          .then(text => {
            alert(text); // Expecting plain text like "Customer added"
            self.listCustomers();
            self.clearForm();
            self.showAddForm(false);
          })
          .catch(error => {
            console.error("Error adding customer:", error);
            alert("Error adding customer: " + error.message);
          });
      };
      this.deleteCustomer = function () {
        alert("delete Customer");
      }

      this.listCustomers = function () {
        fetch('http://localhost:8081/customers')
          .then(response => {
            if (!response.ok) throw new Error("Network response error");
            return response.json();
          })
          .then(data => {
            self.customers(data);
          })
          .catch(error => {
            console.error("Error fetching customers:", error);
          });
      };

      this.deleteCustomer = function (customer) {
        if (!confirm(`Delete customer ${customer.firstName} ${customer.lastName}?`)) return;

        fetch(`http://localhost:8081/customers/${customer.custId}`, {
          method: 'DELETE'
        })
          .then(response => {
            if (!response.ok) throw new Error("Delete failed");
            alert("Customer deleted");
            self.listCustomers();
          })
          .catch(error => {
            console.error("Error deleting customer:", error);
            alert("Cannot delete customer: " + error.message);
          });
      };

      self.editingCustomerId = ko.observable(null);

      // Populate form for editing
      self.editCustomer = function (customer) {
        self.editingCustomerId(customer.custId); // Track the customer being edited
        self.firstName(customer.firstName);
        self.lastName(customer.lastName);
        self.phoneNumber(customer.phoneNumber);
        self.city(customer.city);
        self.emailId(customer.emailId);
        self.showAddForm(true); // Open the form
      };

      self.isEditing = ko.computed(function () {
        return self.editingCustomerId() !== null;
      });
      // Update customer API call
      self.updateCustomer = function () {
        alert("Updating customer");

        const updatedCustomer = {
          custId: self.editingCustomerId(),
          firstName: self.firstName(),
          lastName: self.lastName(),
          phoneNumber: self.phoneNumber(),
          city: self.city(),
          emailId: self.emailId()
        };

        // Validation
        if (!updatedCustomer.custId || !updatedCustomer.firstName || isNaN(updatedCustomer.phoneNumber)) {
          alert("Please enter valid customer details.");
          return;
        }

        fetch(`http://localhost:8081/customers/${updatedCustomer.custId}`, {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(updatedCustomer)
        })
          .then(response => {
            if (!response.ok) throw new Error("Failed to update customer");
            return response.text(); // Plain text response like "Customer updated"
          })
          .then(text => {
            alert(text);
            self.listCustomers();
            self.clearForm();
          })
          .catch(error => {
            console.error("Error updating customer:", error);
            alert("Error updating customer: " + error.message);
          });
      };



    }
    return CustomerViewModel;
  }
);
