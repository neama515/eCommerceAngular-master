import { CurrencyPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { CartService } from '../../core/services/cart/cart.service';
import { AuthService } from '../../core/auth/auth.service';

@Component({
  selector: 'app-cart',
  imports: [CurrencyPipe, RouterLink],
  templateUrl: './cart.html',
  styleUrl: './cart.css',
})
export class Cart {
  private readonly cartService = inject(CartService);
  private readonly authService = inject(AuthService);

  readonly items = this.cartService.items;
  readonly total = this.cartService.total;
  readonly isLoggedIn = this.authService.isLoggedIn;

  updateCount(prodId: string, value: string) {
    this.cartService.updateCount(prodId, Number(value));
  }

  remove(prodId: string) {
    this.cartService.remove(prodId);
  }
}
