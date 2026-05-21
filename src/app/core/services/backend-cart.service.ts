import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class BackendCartService {
  private readonly apiUrl = 'http://localhost:3000/api/v1/cart';

  constructor(private readonly http: HttpClient) {}

  getCart() {
    return this.http.get<unknown>(this.apiUrl);
  }

  addToCart(productId: string, quantity = 1) {
    return this.http.post<unknown>(`${this.apiUrl}/add`, { productId, quantity });
  }

  removeFromCart(productId: string) {
    return this.http.patch<unknown>(`${this.apiUrl}/remove`, { productId });
  }
}
