import { Product } from '../product';
import { Category } from './category.model';

export interface CategoryResponse {
  category?: Category;
  data?: Category;
  products?: Product[];
  message?: string;
}
