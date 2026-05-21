import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map } from 'rxjs/operators';

import { environment } from '../../../environments/environment';

import {
  Product,
  ProductFormValue,
  ProductResponse,
  ProductsByGroupResponse,
} from '../../models/product/index';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private apiUrl = `${environment.apiUrl}/products`;
  private assetsUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

addProduct(value: any, image: File) {
  const formData = new FormData();

  formData.append('name', value.name);
  formData.append('desc', value.desc || '');
  formData.append('price', String(value.price));
  formData.append('stock', String(value.stock));
  formData.append('slug', value.slug);
  formData.append('categoryId', value.categoryId);

  if (value.subCategoryId) {
    formData.append('subCategoryId', value.subCategoryId);
  }

  formData.append('imgURL', image);

  return this.http.post<ProductResponse>(
    this.apiUrl,
    formData
  );
}

  getProducts() {
    return this.http
      .get<Product[]>(this.apiUrl)
      .pipe(
        map((products) =>
          products.filter((product) => !product.isDeleted)
        )
      );
  }

  getBySlug(slug: string) {
    return this.http
      .get<ProductResponse>(`${this.apiUrl}/slug/${slug}`)
      .pipe(map((response) => response.data));
  }

  getByCategory(categoryId: string) {
    return this.http
      .get<ProductsByGroupResponse>(
        `${this.apiUrl}/category/${categoryId}`
      )
      .pipe(map((response) => response.products));
  }


  getBySubCategory(subCategoryId: string) {
    return this.http
      .get<ProductsByGroupResponse>(
        `${this.apiUrl}/subcategory/${subCategoryId}`
      )
      .pipe(map((response) => response.products));
  }

  deleteProduct(id: string) {
    return this.http.delete<ProductResponse>(
      `${this.apiUrl}/${id}`
    );
  }


  imageUrl(product: Product) {
    if (!product.imgUrl) {
      return '';
    }

    if (product.imgUrl.startsWith('http')) {
      return product.imgUrl;
    }

    return `${this.assetsUrl}/${product.imgUrl}`;
  }

 private toFormData(value: ProductFormValue, image: File) {
  const formData = new FormData();

  formData.append('name', value.name);
  formData.append('desc', value.desc || '');
  formData.append('price', String(value.price));
  formData.append('stock', String(value.stock));
  formData.append('slug', value.slug);
  formData.append('categoryId', value.categoryId);

  if (value.subCategoryId) {
    formData.append('subCategoryId', value.subCategoryId);
  }

  if (image) {
    formData.append('imgURL', image); // ✔ important
  }

  return formData;
}

updateProduct(id: string, value: any, image?: File) {
  const formData = new FormData();

  formData.append('name', value.name);
  formData.append('desc', value.desc || '');
  formData.append('price', String(value.price));
  formData.append('stock', String(value.stock));
  formData.append('slug', value.slug);
  formData.append('categoryId', value.categoryId);

  if (value.subCategoryId) {
    formData.append('subCategoryId', value.subCategoryId);
  }

  if (image) {
    formData.append('imgURL', image);
  }

  return this.http.put<ProductResponse>(
    `${this.apiUrl}/${id}`,
    formData
  );
}
}
