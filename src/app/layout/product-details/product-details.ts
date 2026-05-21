import { CurrencyPipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

import { CartService } from '../../core/services/cart/cart.service';
import { Product } from '../../core/models';
import { ProductService } from '../../core/services/products/product.service';

@Component({
  selector: 'app-product-details',
  imports: [CurrencyPipe, RouterLink],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css',
})
export class ProductDetails {
  private readonly route = inject(ActivatedRoute);
  private readonly productService = inject(ProductService);
  private readonly cartService = inject(CartService);

  readonly product = signal<Product | null>(null);
  readonly isLoading = signal(true);
  readonly errorMessage = signal('');

  ngOnInit() {
    const slug = this.route.snapshot.paramMap.get('slug');

    if (!slug) {
      this.errorMessage.set('Product slug is missing.');
      this.isLoading.set(false);
      return;
    }

    this.productService.getBySlug(slug).subscribe({
      next: (product) => {
        this.product.set(product);
        this.isLoading.set(false);
      },
      error: () => {
        this.errorMessage.set('Product was not found.');
        this.isLoading.set(false);
      },
    });
  }

  addToCart(product: Product) {
    this.cartService.add(product);
  }

  imageUrl(product: Product) {
    return this.productService.imageUrl(product);
  }

  stockLabel(product: Product) {
    if (product.stock <= 0) {
      return 'Out of stock';
    }

    if (product.stock <= 3) {
      return `Only ${product.stock} left`;
    }

    return 'Ready to ship';
  }
}
