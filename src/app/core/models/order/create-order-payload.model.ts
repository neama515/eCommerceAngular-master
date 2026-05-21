import { OrderAddress } from './order-address.model';

export interface CreateOrderPayload {
  address: OrderAddress | string;
}
