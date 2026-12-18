import { Component, OnInit } from '@angular/core';
import { Orders } from '../models/orders';
import { OrdersService } from '../services/orders.service';
import { PaginatedOrders } from '../services/orders.service';
import { OrderItemService } from '../services/order-item.service';

@Component({
  selector: 'app-orders',
  templateUrl: './orders.component.html',
  styleUrls: ['./orders.component.css']
})
export class OrdersComponent implements OnInit {
  orders: Orders[] = [];
  customerId: number | null = null;
  restaurantTablesId: number | null = null;
  statusOrderId: number | null = null;
  newStatus: string = 'Preparing';
  showCreateOrderForm: boolean = false;
  editOrderId: number | null = null;
  editCustomerId: number | null = null;
  editRestaurantTablesId: number | null = null;
  editStatus: string = '';
  searchCustomerId: number | null = null;
  pageNumber: number = 0;
  pageSize: number = 2;
  pageResult: PaginatedOrders | null = null;
  searchingCustomerOrders: boolean = false;
  loading: boolean = false;
  errorMessage: string = '';

  constructor(private ordersService: OrdersService, private orderItemService: OrderItemService) {}

  ngOnInit(): void {
    this.loadOrders();
  }

  loadOrders(): void {
    this.pageResult = null;
    this.searchingCustomerOrders = false;
    this.loading = true;
    this.errorMessage = '';

    this.ordersService.getOrders().subscribe({
      next: (orders: Orders[]) => {
        this.orders = orders;
        this.loading = false;
      },
      error: () => {
        this.errorMessage = 'Could not load orders.';
        this.loading = false;
      }
    });
  }

  searchCustomerOrders(): void {
    if (this.searchCustomerId === null) return;
    this.pageNumber = 0;
    this.loadCustomerOrderPage();
  }

  loadCustomerOrderPage(): void {
    if (this.searchCustomerId === null) return;
    this.loading = true;
    this.errorMessage = '';
    this.searchingCustomerOrders = true;
    this.ordersService.getCustomerOrders(this.searchCustomerId, this.pageNumber, this.pageSize).subscribe({
      next: (result: PaginatedOrders) => {
        this.pageResult = result;
        this.orders = result.content;
        this.loading = false;
      },
      error: () => {
        this.errorMessage = 'Could not load customer orders.';
        this.loading = false;
      }
    });
  }

  previousPage(): void {
    if (this.pageResult && !this.pageResult.first) {
      this.pageNumber--;
      this.loadCustomerOrderPage();
    }
  }

  nextPage(): void {
    if (this.pageResult && !this.pageResult.last) {
      this.pageNumber++;
      this.loadCustomerOrderPage();
    }
  }

  showAllOrders(): void {
    this.searchCustomerId = null;
    this.pageNumber = 0;
    this.loadOrders();
  }

  reloadCurrentOrders(): void {
    if (this.searchingCustomerOrders && this.searchCustomerId !== null) {
      this.loadCustomerOrderPage();
    } else {
      this.loadOrders();
    }
  }

  createOrder(): void {
    if (this.customerId === null || this.restaurantTablesId === null) return;
    this.errorMessage = '';

    this.ordersService.createOrder({
      customerId: this.customerId,
      restaurantTablesId: this.restaurantTablesId
    }).subscribe({
      next: () => {
        this.customerId = null;
        this.restaurantTablesId = null;
        this.showCreateOrderForm = false;
        this.errorMessage = '';
        this.loadOrders();
      },
      error: (error) => {
        if (error.status === 409) {
          this.errorMessage = 'This table is occupied. Choose an available table.';
        } else {
          this.errorMessage = 'Could not create order.';
        }
      }
    });
  }

  cancelCreateOrder(): void {
    this.errorMessage = '';
    this.customerId = null;
    this.restaurantTablesId = null;
    this.showCreateOrderForm = false;
  }

  editOrder(order: Orders): void {
    this.errorMessage = '';
    this.showCreateOrderForm = false;
    this.editOrderId = order.id;
    this.editCustomerId = order.customerId;
    this.editRestaurantTablesId = order.restaurantTablesId;
    this.editStatus = order.status;
  }

  saveOrder(): void {
    if (this.editOrderId === null || this.editCustomerId === null || this.editRestaurantTablesId === null) return;
    this.errorMessage = '';

    const order = {
      customerId: this.editCustomerId,
      restaurantTablesId: this.editRestaurantTablesId,
      status: this.editStatus
    };

    this.ordersService.updateOrder(this.editOrderId, order).subscribe({
      next: () => {
        this.cancelEditing();
        this.reloadCurrentOrders();
      },
      error: () => this.errorMessage = 'Could not update order. Check the customer ID and try again.'
    });
  }

  cancelEditing(): void {
    this.errorMessage = '';
    this.editOrderId = null;
    this.editCustomerId = null;
    this.editRestaurantTablesId = null;
    this.editStatus = '';
  }

  deleteOrder(id: number): void {
    this.errorMessage = '';

    this.orderItemService.getOrderItems().subscribe({
      next: (orderItems) => {
        let orderHasItems = false;
        for (const item of orderItems) {
          if (item.ordersId === id) {
            orderHasItems = true;
          }
        }

        if (orderHasItems) {
          this.errorMessage = 'Remove this order’s items before deleting the order.';
          return;
        }

        this.ordersService.deleteOrder(id).subscribe({
          next: () => {
            if (this.editOrderId === id) {
              this.cancelEditing();
            }
            this.reloadCurrentOrders();
          },
          error: () => this.errorMessage = 'Could not delete order.'
        });
      },
      error: () => this.errorMessage = 'Could not check this order’s items. The order was not deleted.'
    });
  }

  updateOrderStatus(id: number | null): void {
    if (id === null) return;
    this.errorMessage = '';
    this.ordersService.updateStatus(id, this.newStatus).subscribe({
      next: () => this.reloadCurrentOrders(),
      error: () => this.errorMessage = 'Could not update order status.'
    });
  }
}
