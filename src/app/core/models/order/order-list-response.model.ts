import { Order } from './order.model';

export interface OrderListResponse {
  results: number;
  orders: Order[];
}
