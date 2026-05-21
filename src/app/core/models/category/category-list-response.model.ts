import { Category } from './category.model';

export interface CategoryListResponse {
  results: number;
  categories: Category[];
}
