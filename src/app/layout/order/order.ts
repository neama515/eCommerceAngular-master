import { CurrencyPipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { forkJoin, switchMap } from 'rxjs';

import { CartService } from '../../core/services/cart/cart.service';
import { BackendCartService } from '../../core/services/backend-cart.service';
import { OrderService } from '../../core/services/order.service';

@Component({
  selector: 'app-order',
  imports: [CurrencyPipe, ReactiveFormsModule, RouterLink],
  templateUrl: './order.html',
  styleUrl: './order.css',
})
export class Order {
  private readonly formBuilder = inject(FormBuilder);
  private readonly cartService = inject(CartService);
  private readonly backendCartService = inject(BackendCartService);
  private readonly orderService = inject(OrderService);
  private readonly router = inject(Router);

  readonly items = this.cartService.items;
  readonly total = this.cartService.total;
  readonly message = signal('');
  readonly isSubmitting = signal(false);

  readonly addressForm = this.formBuilder.nonNullable.group({
    label: ['home' as 'home' | 'work' | 'other'],
    city: ['', [Validators.required]],
    street: ['', [Validators.required]],
    building: ['', [Validators.required]],
    floor: [''],
    apartment: [''],
  });



submit() {
  this.message.set('');
console.log(this.items());

  if (this.addressForm.invalid) {
    this.addressForm.markAllAsTouched();
    return;
  }

  if (!this.items().length) {
    this.message.set('Your cart is empty.');
    return;
  }

  this.isSubmitting.set(true);

  const address = this.addressForm.getRawValue();

  const formattedAddress = `${address.city}, ${address.street}, ${address.building}`;

  this.orderService.createOrder({
    address: formattedAddress
  }).subscribe({
    next: () => {
      this.cartService.clear();
      this.router.navigateByUrl('/account');
    },
    error: (error) => {
      this.message.set(error?.error?.message || 'Error');
      this.isSubmitting.set(false);
    },
    complete: () => this.isSubmitting.set(false),
  });
}
}
