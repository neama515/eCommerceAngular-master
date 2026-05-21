import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map } from 'rxjs';

import {
  Category,
  CategoryFormValue,
  CategoryListResponse,
  CategoryResponse,
} from '../models';

@Injectable({
  providedIn: 'root',
})
export class CategoryService {
  private readonly apiUrl = 'http://localhost:3000/api/v1/category';

  constructor(private readonly http: HttpClient) {}

  getCategories() {
    return this.http
      .get<CategoryListResponse>(this.apiUrl)
      .pipe(map((response) => response.categories));
  }

  getCategory(id: string) {
    return this.http.get<CategoryResponse>(`${this.apiUrl}/${id}`);
  }

  addCategory(value: CategoryFormValue) {
    return this.http.post<CategoryResponse>(this.apiUrl, value);
  }

  updateCategory(id: string, value: CategoryFormValue) {
    return this.http.put<CategoryResponse>(`${this.apiUrl}/${id}`, value);
  }

  deleteCategory(id: string) {
    return this.http.delete<CategoryResponse>(`${this.apiUrl}/${id}`);
  }

  activateCategory(id: string) {
    return this.http.patch<CategoryResponse>(`${this.apiUrl}/${id}/activate`, {});
  }

  deactivateCategory(id: string) {
    return this.http.patch<CategoryResponse>(`${this.apiUrl}/${id}/deactivate`, {});
  }
}
