import { Product } from '../product';
import { SubCategory } from './sub-category.model';

export interface SubCategoryResponse {
  subCategory?: SubCategory;
  data?: SubCategory;
  products?: Product[];
  message?: string;
}
