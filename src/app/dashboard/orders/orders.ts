import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { Order, OrderStatus } from '../../core/models';
import { OrderService } from '../../core/services/order.service';

@Component({
  selector: 'app-orders',
  imports: [CurrencyPipe, DatePipe, FormsModule],
  templateUrl: './orders.html',
  styleUrl: './orders.css',
})
export class Orders {
  private readonly orderService = inject(OrderService);

  readonly orders = signal<Order[]>([]);
  readonly isLoading = signal(true);
  readonly message = signal('');
  readonly statuses: OrderStatus[] = [
    'pending',
    'preparing',
    'shipped',
    'delivered',
    'refused',
    'cancelByUser',
    'cancelByAdmin',
  ];

  ngOnInit() {
    this.loadOrders();
  }

  updateStatus(orderId: string, status: OrderStatus) {
    this.orderService.updateStatus(orderId, status).subscribe({
      next: () => this.loadOrders(),
      error: () => this.message.set('Could not update order status.'),
    });
  }

  cancelByAdmin(orderId: string) {
    this.orderService.cancelByAdmin(orderId).subscribe({
      next: () => this.loadOrders(),
      error: () => this.message.set('Could not cancel order.'),
    });
  }

  approveRefund(orderId: string) {
    this.orderService.approveRefund(orderId).subscribe({
      next: () => this.loadOrders(),
      error: () => this.message.set('Could not approve refund.'),
    });
  }

  userName(order: Order) {
    return typeof order.user === 'string' ? order.user : order.user.name;
  }

  private loadOrders() {
    this.orderService.getAllOrders().subscribe({
      next: (response) => {
        this.orders.set(response.orders);
        this.isLoading.set(false);
      },
      error: () => {
        this.message.set('Could not load orders.');
        this.isLoading.set(false);
      },
    });
  }
}
