import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map } from 'rxjs';

import {
  SubCategory,
  SubCategoryFormValue,
  SubCategoryListResponse,
  SubCategoryResponse,
} from '../models';

@Injectable({
  providedIn: 'root',
})
export class SubCategoryService {
  private readonly apiUrl = 'http://localhost:3000/api/v1/subCategory';

  constructor(private readonly http: HttpClient) {}

  getSubCategories() {
    return this.http
      .get<SubCategoryListResponse>(this.apiUrl)
      .pipe(map((response) => response.data));
  }

  getSubCategory(id: string) {
    return this.http.get<SubCategoryResponse>(`${this.apiUrl}/${id}`);
  }

  addSubCategory(value: SubCategoryFormValue) {
    return this.http.post<SubCategoryResponse>(this.apiUrl, value);
  }

  updateSubCategory(id: string, value: SubCategoryFormValue) {
    return this.http.put<SubCategoryResponse>(`${this.apiUrl}/${id}`, value);
  }

  deleteSubCategory(id: string) {
    return this.http.delete<SubCategoryResponse>(`${this.apiUrl}/${id}`);
  }

  activateSubCategory(id: string) {
    return this.http.patch<SubCategoryResponse>(`${this.apiUrl}/${id}/activate`, {});
  }

  deactivateSubCategory(id: string) {
    return this.http.patch<SubCategoryResponse>(`${this.apiUrl}/${id}/deactivate`, {});
  }
}
