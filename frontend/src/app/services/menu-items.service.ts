import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { MenuItems } from '../models/menu-items';

@Injectable({ providedIn: 'root' })
export class MenuItemsService {
  private readonly apiUrl = 'http://localhost:8081/menuItem';
  constructor(private http: HttpClient) {}
  getMenuItems(): Observable<MenuItems[]> { return this.http.get<MenuItems[]>(this.apiUrl + '/get-menus'); }
  createMenuItem(item: {name:string;description:string;category:string;price:number;avilable:boolean}): Observable<void> { return this.http.post<void>(this.apiUrl + '/create', item); }
  updateMenuItem(id:number,item:MenuItems): Observable<MenuItems> { return this.http.put<MenuItems>(this.apiUrl + '/update-menu/' + id,item); }
  deleteMenuItem(id:number): Observable<void> { return this.http.delete<void>(this.apiUrl + '/delete-menu/' + id); }
  updateAvailability(id:number,availability:boolean): Observable<MenuItems> { return this.http.patch<MenuItems>(this.apiUrl + '/update-availability/' + id + '?availability=' + availability, {}); }
}
