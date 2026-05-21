import { CurrencyPipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { Product, Testimonial } from '../../core/models';
import { TestimonialService } from '../../core/services/testimonial.service';
import { ProductService } from '../../core/services/products/product.service';
import { environment } from '../../environments/environment';
import { TestimonialForm } from '../testimonial-form/testimonial-form';

@Component({
  selector: 'app-home',
  imports: [CurrencyPipe, RouterLink,TestimonialForm],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  private readonly productService = inject(ProductService);
  private readonly testimonialService = inject(TestimonialService);
 staticURL = environment.staticFilesURL

  readonly products = signal<Product[]>([]);
  readonly testimonials = signal<Testimonial[]>([]);
  readonly isLoading = signal(true);
  readonly newArrivals = computed(() => this.products().slice(0, 6));
  readonly bestSellers = computed(() =>
    [...this.products()].sort((a, b) => b.stock - a.stock).slice(0, 4),
  );
readonly approvedTestimonials = computed(() =>
  this.testimonials().slice(0, 6),
);

  ngOnInit() {
    this.productService.getProducts().subscribe({
      next: (products) => {
        this.products.set(products);
        this.isLoading.set(false);
      },
      error: () => {
        this.isLoading.set(false);
      },
    });

    this.testimonialService.getApprovedTestimonials().subscribe({
      next: (response) => this.testimonials.set(response.testimonials),
    });
  }

  imageUrl(product: Product) {
    return this.productService.imageUrl(product);
  }

  displayName(testimonial: Testimonial) {
    if (typeof testimonial.userId === 'string') {
      return testimonial.userName || 'Customer';
    }

    return testimonial.userId.name;
  }
}
