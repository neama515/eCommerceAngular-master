import { Product } from '../product';

export interface OrderItem {
  productId: string | Product;
  quantity: number;
  price: number;
  name?: string;
}
