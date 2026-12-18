import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { RestaurantTable } from '../models/restaurant-table';

@Injectable({ providedIn: 'root' })
export class RestaurantTableService {
  private readonly apiUrl = 'http://localhost:8081/restaurantTable';

  constructor(private http: HttpClient) {}

  getTables(): Observable<RestaurantTable[]> {
    return this.http.get<RestaurantTable[]>(this.apiUrl + '/get-tables');
  }

  createTable(table: { tableNumber: number; capacity: number; status: string }): Observable<void> {
    return this.http.post<void>(this.apiUrl + '/create', table);
  }

  updateTable(id: number, table: RestaurantTable): Observable<RestaurantTable> {
    return this.http.put<RestaurantTable>(this.apiUrl + '/update-table/' + id, table);
  }

  deleteTable(id: number): Observable<void> {
    return this.http.delete<void>(this.apiUrl + '/delete-by-id/' + id);
  }

  updateTableStatus(id: number, statue: string): Observable<RestaurantTable> {
    return this.http.patch<RestaurantTable>(
      this.apiUrl + '/update-Status/' + id + '?statue=' + encodeURIComponent(statue),
      {}
    );
  }
}
