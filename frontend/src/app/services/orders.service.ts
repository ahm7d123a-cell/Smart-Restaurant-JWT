import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Orders } from '../models/orders';

export interface PaginatedOrders {
  content: Orders[];
  totalPages: number;
  totalElements: number;
  number: number;
  first: boolean;
  last: boolean;
}

@Injectable({ providedIn: 'root' })
export class OrdersService {
  private apiUrl = 'http://localhost:8081/orders';

  constructor(private http: HttpClient) {}

  getOrders(): Observable<Orders[]> {
    return this.http.get<Orders[]>(this.apiUrl + '/get-orders');
  }

  getCustomerOrders(customerId: number, pageNumber: number, pageSize: number): Observable<PaginatedOrders> {
    return this.http.get<PaginatedOrders>(this.apiUrl + '/get-customer-orders/' + customerId
      + '?pageNumber=' + pageNumber + '&pageSize=' + pageSize);
  }

  createOrder(order: { customerId: number; restaurantTablesId: number }): Observable<void> {
    return this.http.post<void>(this.apiUrl + '/create', order);
  }

  updateOrder(id: number, order: { customerId: number; restaurantTablesId: number; status: string }): Observable<Orders> {
    return this.http.put<Orders>(this.apiUrl + '/update-order/' + id, order);
  }

  deleteOrder(id: number): Observable<void> {
    return this.http.delete<void>(this.apiUrl + '/delete-order/' + id);
  }

  updateStatus(id: number, status: string): Observable<Orders> {
    return this.http.patch<Orders>(this.apiUrl + '/update-status/' + id + '?status=' + encodeURIComponent(status), {});
  }
}
