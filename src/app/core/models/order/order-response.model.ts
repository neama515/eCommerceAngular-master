import { Order } from './order.model';

export interface OrderResponse {
  message?: string;
  order: Order;
}
