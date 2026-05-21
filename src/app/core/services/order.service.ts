import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

import {
  CreateOrderPayload,
  OrderListResponse,
  OrderResponse,
  OrderStatus,
} from '../models';

@Injectable({
  providedIn: 'root',
})
export class OrderService {
  private readonly apiUrl = 'http://localhost:3000/api/v1/order';

  constructor(private readonly http: HttpClient) {}

  createOrder(payload: CreateOrderPayload) {
    console.log('Creating order with payload:', payload);
    return this.http.post<OrderResponse>(this.apiUrl, payload);
  }

  getMyOrders() {
    return this.http.get<OrderListResponse>(`${this.apiUrl}/my-orders`);
  }

  getAllOrders() {
    return this.http.get<OrderListResponse>(this.apiUrl);
  }

  cancelOrder(orderId: string) {
    return this.http.patch<OrderResponse>(`${this.apiUrl}/${orderId}/cancel`, {});
  }

  updateStatus(orderId: string, status: OrderStatus) {
    return this.http.patch<OrderResponse>(`${this.apiUrl}/${orderId}/status`, {
      status,
    });
  }

  cancelByAdmin(orderId: string) {
    return this.http.patch<OrderResponse>(
      `${this.apiUrl}/${orderId}/cancel-admin`,
      {},
    );
  }

  requestRefund(orderId: string, reason: string) {
    return this.http.post<OrderResponse>(`${this.apiUrl}/${orderId}/refund`, {
      reason,
    });
  }

  approveRefund(orderId: string) {
    return this.http.patch<OrderResponse>(
      `${this.apiUrl}/${orderId}/refund/approve`,
      {},
    );
  }
}
