import { CurrencyPipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';

import { CartService } from '../../core/services/cart/cart.service';
import { Category, Product, SubCategory } from '../../core/models';
import { CategoryService } from '../../core/services/category.service';
import { SubCategoryService } from '../../core/services/sub-category.service';
import { ProductService } from '../../core/services/products/product.service';
import { environment } from '../../environments/environment';

@Component({
  selector: 'app-product-list',
  imports: [CurrencyPipe, FormsModule, RouterLink],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
})
export class ProductList {
  private readonly route = inject(ActivatedRoute);
  private readonly productService = inject(ProductService);
  private readonly cartService = inject(CartService);
  private readonly categoryService = inject(CategoryService);
  private readonly subCategoryService = inject(SubCategoryService);

  readonly products = signal<Product[]>([]);
  readonly categories = signal<Category[]>([]);
  readonly subCategories = signal<SubCategory[]>([]);
  readonly isLoading = signal(true);
  readonly errorMessage = signal('');
  readonly searchTerm = signal('');
  readonly categoryId = signal('');
  readonly subCategoryId = signal('');
  readonly maxPrice = signal<number | null>(null);
  readonly audience = signal('');
 staticURL = environment.staticFilesURL

  readonly filteredProducts = computed(() => {
    const searchTerm = this.searchTerm().trim().toLowerCase();
    const categoryId = this.categoryId().trim();
    const subCategoryId = this.subCategoryId().trim();
    const maxPrice = this.maxPrice();
    const audience = this.audience();

    return this.products().filter((product) => {
      const text = `${product.name} ${product.desc || ''}`.toLowerCase();
      const matchesSearch = !searchTerm || text.includes(searchTerm);
      const matchesCategory = !categoryId || product.categoryId === categoryId;
      const matchesSubCategory =
        !subCategoryId || product.subCategoryId === subCategoryId;
      const matchesPrice = maxPrice === null || product.price <= maxPrice;
      const matchesAudience = !audience || text.includes(audience);

      return (
        matchesSearch &&
        matchesCategory &&
        matchesSubCategory &&
        matchesPrice &&
        matchesAudience
      );
    });
  });

  ngOnInit() {

    this.route.queryParamMap.subscribe((params) => {
      this.categoryId.set(params.get('categoryId') || '');
      this.subCategoryId.set(params.get('subCategoryId') || '');
    });

    this.productService.getProducts().subscribe({
      next: (products) => {
        this.products.set(products);
        this.isLoading.set(false);
      },
      error: () => {
        this.errorMessage.set('Could not load products from the backend.');
        this.isLoading.set(false);
      },
    });

    this.categoryService.getCategories().subscribe({
      next: (categories) => this.categories.set(categories),
    });

    this.subCategoryService.getSubCategories().subscribe({
      next: (subCategories) => this.subCategories.set(subCategories),
    });
  }

  setSearchTerm(value: string) {
    this.searchTerm.set(value);
  }

  setCategoryId(value: string) {
    this.categoryId.set(value);
  }

  setSubCategoryId(value: string) {
    this.subCategoryId.set(value);
  }

  setMaxPrice(value: string) {
    this.maxPrice.set(value ? Number(value) : null);
  }

  setAudience(value: string) {
    this.audience.set(value);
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

    return 'In stock';
  }
}
