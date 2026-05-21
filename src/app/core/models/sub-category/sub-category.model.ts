import { Category } from '../category';

export interface SubCategory {
  _id: string;
  name: string;
  slug: string;
  categoryId: string | Pick<Category, '_id' | 'name'>;
  isDeleted: boolean;
  isActive: boolean;
}
