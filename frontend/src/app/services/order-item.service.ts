import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { OrderItem } from '../models/order-item';

@Injectable({ providedIn: 'root' })
export class OrderItemService {
  private readonly apiUrl = 'http://localhost:8081/order-item';

  constructor(private http: HttpClient) {}

  getOrderItems(): Observable<OrderItem[]> {
    return this.http.get<OrderItem[]>(this.apiUrl + '/get-orderItem');
  }

  createOrderItem(item: { menuItemsId: number; ordersId: number; quantity: number }): Observable<void> {
    return this.http.post<void>(this.apiUrl + '/create', item);
  }

  updateOrderItem(id: number, item: OrderItem): Observable<OrderItem> {
    return this.http.put<OrderItem>(this.apiUrl + '/update-orderItem/' + id, item);
  }

  deleteOrderItem(id: number): Observable<void> {
    return this.http.delete<void>(this.apiUrl + '/delete-order/' + id);
  }
}
