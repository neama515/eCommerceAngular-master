import { Injectable, computed, signal } from '@angular/core';

import { CartItem, Product } from '../../models';

const CART_KEY = 'ecommerce_guest_cart';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  private readonly itemsSignal = signal<CartItem[]>(this.getStoredItems());

  readonly items = this.itemsSignal.asReadonly();
  readonly count = computed(() =>
    this.itemsSignal().reduce((total, item) => total + item.quantity, 0),
  );
  readonly total = computed(() =>
    this.itemsSignal().reduce((total, item) => total + item.quantity * item.price, 0),
  );
add(product: Product, quantity: number = 1) {
    if (product.stock <= 0) {
      return;
    }

    const items = this.itemsSignal();
    const existingItem = items.find((item) => item.prodId === product._id);
    const nextQuantity = Math.min((existingItem?.quantity || 0) + quantity, product.stock);

    const nextItems = existingItem
      ? items.map((item) =>
          item.prodId === product._id
            ? {
                ...item,
                quantity: nextQuantity,
                price: product.price,
                stock: product.stock,
                isPriceChanged: item.price !== product.price,
              }
            : item,
        )
      : [
          ...items,
          {
            prodId: product._id,
            quantity: nextQuantity,
            price: product.price,
            name: product.name,
            slug: product.slug,
            imgUrl: product.imgUrl,
            stock: product.stock,
            isPriceChanged: false,
          },
        ];

    this.setItems(nextItems);
  }

  updateCount(prodId: string, count: number) {
    const nextItems = this.itemsSignal()
      .map((item) =>
        item.prodId === prodId
          ? { ...item, quantity: Math.min(Math.max(count, 1), item.stock) }
          : item,
      )
      .filter((item) => item.quantity > 0);

    this.setItems(nextItems);
  }

  remove(prodId: string) {
    this.setItems(this.itemsSignal().filter((item) => item.prodId !== prodId));
  }

  clear() {
    this.setItems([]);
  }

  private setItems(items: CartItem[]) {
    localStorage.setItem(CART_KEY, JSON.stringify(items));
    this.itemsSignal.set(items);
  }

  private getStoredItems() {
    const storedItems = localStorage.getItem(CART_KEY);

    if (!storedItems) {
      return [];
    }

    try {
      return JSON.parse(storedItems) as CartItem[];
    } catch {
      localStorage.removeItem(CART_KEY);
      return [];
    }
  }
}
