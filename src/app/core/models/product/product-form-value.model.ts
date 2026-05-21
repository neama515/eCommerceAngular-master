export interface ProductFormValue {
  name: string;
  desc: string;
  price: number;
  stock: number;
  slug: string;
  categoryId: string;
  subCategoryId?: string;
  imgURL?: string | null;
}
