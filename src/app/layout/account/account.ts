import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { AuthService } from '../../core/auth/auth.service';
import { Order } from '../../core/models';
import { OrderService } from '../../core/services/order.service';

@Component({
  selector: 'app-account',
  imports: [CurrencyPipe, DatePipe, FormsModule, RouterLink],
  templateUrl: './account.html',
  styleUrl: './account.css',
})
export class Account {
  private readonly authService = inject(AuthService);
  private readonly orderService = inject(OrderService);
  private readonly router = inject(Router);

  readonly user = this.authService.user;
  readonly isLoggedIn = this.authService.isLoggedIn;
  readonly token = this.authService.token;
  readonly orders = signal<Order[]>([]);
  readonly ordersMessage = signal('');
  readonly refundReasons = signal<Record<string, string>>({});
  readonly isAdmin = this.authService.isAdmin;

  ngOnInit() {
    this.loadOrders();
  }

  logout() {
    this.authService.logout();
    this.router.navigateByUrl('/login');
  }

  canCancel(order: Order) {
    return ['pending', 'preparing'].includes(order.status);
  }

  canRequestRefund(order: Order) {
    return order.status === 'delivered' && order.refundStatus === 'none';
  }

  orderDate(order: Order) {
    return order.createdAt || order.orderedAt;
  }

  cancelOrder(orderId: string) {
    this.orderService.cancelOrder(orderId).subscribe({
      next: () => {
        this.ordersMessage.set('Order cancelled.');
        this.loadOrders();
      },
      error: (error) => {
        this.ordersMessage.set(
          error?.error?.err || error?.error?.message || 'Could not cancel order.',
        );
      },
    });
  }

  setRefundReason(orderId: string, reason: string) {
    this.refundReasons.update((reasons) => ({ ...reasons, [orderId]: reason }));
  }

  requestRefund(orderId: string) {
    const reason = this.refundReasons()[orderId]?.trim();

    if (!reason) {
      this.ordersMessage.set('Write a refund reason first.');
      return;
    }

    this.orderService.requestRefund(orderId, reason).subscribe({
      next: () => {
        this.ordersMessage.set('Refund request sent.');
        this.setRefundReason(orderId, '');
        this.loadOrders();
      },
      error: (error) => {
        this.ordersMessage.set(
          error?.error?.err ||
            error?.error?.message ||
            'Could not request refund.',
        );
      },
    });
  }

  private loadOrders() {
    this.orderService.getMyOrders().subscribe({
      next: (response) => this.orders.set(response.orders),
      error: () => this.ordersMessage.set('Could not load your orders.'),
    });
  }
}
