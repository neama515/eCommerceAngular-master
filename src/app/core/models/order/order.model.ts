import { OrderItem } from './order-item.model';

export type OrderStatus =
  | 'pending'
  | 'preparing'
  | 'shipped'
  | 'delivered'
  | 'refused'
  | 'cancelByUser'
  | 'cancelByAdmin';

export type RefundStatus = 'none' | 'requested' | 'approved';

export interface Order {
  _id: string;
  user: string | { _id: string; name: string; phone: string };
  products: OrderItem[];
  totalPrice: number;
  address: string;
  status: OrderStatus;
  refundStatus: RefundStatus;
  refundReason?: string;
  orderedAt: string;
  createdAt?: string;
  updatedAt?: string;
}
