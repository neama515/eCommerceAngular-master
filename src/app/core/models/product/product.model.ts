export interface Product {
  _id: string;
  name: string;
  desc?: string;
  imgUrl?: string;
  stock: number;
  price: number;
  slug: string;
  isDeleted: boolean;
  categoryId: string;
  subCategoryId?: string;
}
