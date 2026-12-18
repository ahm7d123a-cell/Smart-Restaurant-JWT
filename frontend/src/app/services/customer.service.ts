import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Customer } from '../models/customer';

@Injectable({ providedIn: 'root' })
export class CustomerService {
  private readonly apiUrl = 'http://localhost:8081/customer';

  constructor(private http: HttpClient) {}

  getCustomers(): Observable<Customer[]> {
    return this.http.get<Customer[]>(this.apiUrl + '/get-customers');
  }

  createCustomer(customer: { firstName: string; lastName: string; phone: string }): Observable<void> {
    return this.http.post<void>(this.apiUrl + '/create', customer);
  }

  updateCustomer(id: number, customer: Customer): Observable<Customer> {
    return this.http.put<Customer>(this.apiUrl + '/update-customer/' + id, customer);
  }

  deleteCustomer(id: number): Observable<void> {
    return this.http.delete<void>(this.apiUrl + '/delete-customer-by-id/' + id);
  }
}
