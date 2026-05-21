import { Product } from './product.model';

export interface ProductsByGroupResponse {
  results: number;
  products: Product[];
}
