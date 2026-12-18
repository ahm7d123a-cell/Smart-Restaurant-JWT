import { Component, OnInit } from '@angular/core';
import { OrderItem } from '../models/order-item';
import { OrderItemService } from '../services/order-item.service';

@Component({
  selector: 'app-order-items',
  templateUrl: './order-items.component.html',
  styleUrls: ['./order-items.component.css']
})
export class OrderItemsComponent implements OnInit {
  orderItems: OrderItem[] = [];
  ordersId: number | null = null;
  menuItemsId: number | null = null;
  quantity: number | null = null;
  editOrderItemId: number | null = null;
  showAddForm: boolean = false;
  loading: boolean = false;
  errorMessage: string = '';

  constructor(private orderItemService: OrderItemService) {}

  ngOnInit(): void {
    this.loadOrderItems();
  }

  loadOrderItems(): void {
    this.loading = true;
    this.errorMessage = '';

    this.orderItemService.getOrderItems().subscribe({
      next: (orderItems: OrderItem[]) => {
        this.orderItems = orderItems;
        this.loading = false;
      },
      error: (error) => {
        console.error('Failed to load order items:', error);
        this.errorMessage = 'Could not load order items.';
        this.loading = false;
      }
    });
  }

  saveOrderItem(): void {
    if (this.ordersId === null || this.menuItemsId === null || this.quantity === null) return;
    const item = { ordersId: this.ordersId, menuItemsId: this.menuItemsId, quantity: this.quantity };
    this.orderItemService.createOrderItem(item).subscribe({
      next: () => {
        this.clearForm();
        this.loadOrderItems();
      },
      error: (error) => {
        this.errorMessage = error.status === 409
          ? 'The menu item is unavailable or quantity is invalid.'
          : 'Could not add order item.';
      }
    });
  }

  editQuantity(item: OrderItem): void {
    this.showAddForm = false;
    this.editOrderItemId = item.id;
    this.ordersId = item.ordersId;
    this.menuItemsId = item.menuItemsId;
    this.quantity = item.quantity;
  }

  updateQuantity(): void {
    if (this.editOrderItemId === null || this.quantity === null) return;
    const item = this.orderItems.find(value => value.id === this.editOrderItemId);
    if (!item) return;
    const updatedItem: OrderItem = {
      id: item.id,
      ordersId: item.ordersId,
      menuItemsId: item.menuItemsId,
      unitPrice: item.unitPrice,
      quantity: this.quantity
    };
    this.orderItemService.updateOrderItem(item.id, updatedItem).subscribe({
      next: () => {
        this.clearForm();
        this.loadOrderItems();
      },
      error: (error) => {
        this.errorMessage = error.status === 409
          ? 'Quantity must be greater than zero.'
          : 'Could not update order item.';
      }
    });
  }

  deleteOrderItem(id: number): void {
    this.orderItemService.deleteOrderItem(id).subscribe({
      next: () => {
        if (this.editOrderItemId === id) {
          this.clearForm();
        }
        this.loadOrderItems();
      },
      error: () => this.errorMessage = 'Could not delete order item.'
    });
  }

  clearForm(): void {
    this.ordersId = null;
    this.menuItemsId = null;
    this.quantity = null;
    this.editOrderItemId = null;
    this.showAddForm = false;
  }
}
