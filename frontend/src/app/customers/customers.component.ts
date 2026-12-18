import { Component, OnInit } from '@angular/core';
import { Customer } from '../models/customer';
import { CustomerService } from '../services/customer.service';

@Component({
  selector: 'app-customers',
  templateUrl: './customers.component.html',
  styleUrls: ['./customers.component.css']
})
export class CustomersComponent implements OnInit {
  customers: Customer[] = [];
  firstName: string = '';
  lastName: string = '';
  phone: string = '';
  editCustomerId: number | null = null;
  showCustomerForm: boolean = false;
  loading: boolean = false;
  errorMessage: string = '';

  constructor(private customerService: CustomerService) {}

  ngOnInit(): void {
    this.loadCustomers();
  }

  loadCustomers(): void {
    this.loading = true;
    this.errorMessage = '';

    this.customerService.getCustomers().subscribe({
      next: (customers: Customer[]) => {
        this.customers = customers;
        this.loading = false;
      },
      error: (error) => {
        console.error('Failed to load customers:', error);
        this.errorMessage = 'Could not load customers.';
        this.loading = false;
      }
    });
  }

  saveCustomer(): void {
    if (this.editCustomerId === null) {
      const customer = {
        firstName: this.firstName,
        lastName: this.lastName,
        phone: this.phone
      };

      this.customerService.createCustomer(customer).subscribe({
        next: () => {
          this.clearForm();
          this.loadCustomers();
        },
        error: (error) => {
          console.error('Failed to create customer:', error);
          this.errorMessage = 'Could not create customer.';
        }
      });
    } else {
      const customer: Customer = {
        id: this.editCustomerId,
        firstName: this.firstName,
        lastName: this.lastName,
        phone: this.phone
      };

      this.customerService.updateCustomer(this.editCustomerId, customer).subscribe({
        next: () => {
          this.clearForm();
          this.loadCustomers();
        },
        error: (error) => {
          console.error('Failed to update customer:', error);
          this.errorMessage = 'Could not update customer.';
        }
      });
    }
  }

  editCustomer(customer: Customer): void {
    this.showCustomerForm = true;
    this.editCustomerId = customer.id;
    this.firstName = customer.firstName;
    this.lastName = customer.lastName;
    this.phone = customer.phone;
  }

  deleteCustomer(id: number): void {
    this.customerService.deleteCustomer(id).subscribe({
      next: () => this.loadCustomers(),
      error: (error) => {
        console.error('Failed to delete customer:', error);
        this.errorMessage = 'Could not delete customer.';
      }
    });
  }

  clearForm(): void {
    this.firstName = '';
    this.lastName = '';
    this.phone = '';
    this.editCustomerId = null;
    this.showCustomerForm = false;
  }
}
