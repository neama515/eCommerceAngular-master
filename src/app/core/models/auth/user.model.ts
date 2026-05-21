import { UserAddress } from './user-address.model';
import { UserCartItem } from './user-cart-item.model';

export interface User {
  _id: string;
  name: string;
  email?: string;
  phone: string;
  gender?: 'male' | 'female' | 'other';
  role: 'user' | 'admin';
  addresses?: UserAddress[];
  cart?: {
    items: UserCartItem[];
    totalPrice: number;
  };
}
