import { CurrencyPipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

import { Category, Product, SubCategory } from '../../core/models';
import { ProductService } from '../../core/services/products/product.service';
import { CategoryService } from '../../core/services/category.service';
import { SubCategoryService } from '../../core/services/sub-category.service';

@Component({
  selector: 'app-products',
  imports: [CurrencyPipe, ReactiveFormsModule],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products {
  private readonly productService = inject(ProductService);
  private readonly categoryService = inject(CategoryService);
  private readonly subCategoryService = inject(SubCategoryService);
  private readonly formBuilder = inject(FormBuilder);

  readonly products = signal<Product[]>([]);
  readonly categories = signal<Category[]>([]);
  readonly subCategories = signal<SubCategory[]>([]);

  readonly selectedCategoryId = signal('');
  readonly isNewCategorySelected = signal(false);
  readonly isNewSubCategorySelected = signal(false);

  readonly isLoading = signal(true);
  readonly message = signal('');

  readonly editingProductId = signal<string | null>(null);

  selectedImage: File | null = null;

  readonly filteredSubCategories = computed(() => {
    const catId = this.selectedCategoryId();

    if (!catId || catId === 'new') {
      return [];
    }

    return this.subCategories().filter((sub) => {
      const subCatId =
        typeof sub.categoryId === 'string'
          ? sub.categoryId
          : sub.categoryId?._id;

      return subCatId === catId;
    });
  });

  readonly productForm = this.formBuilder.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    desc: [''],
    price: [0, [Validators.required, Validators.min(1)]],
    stock: [0, [Validators.required, Validators.min(0)]],
    slug: ['', [Validators.required]],
    categoryId: ['', [Validators.required]],
    subCategoryId: [''],
    newCategoryName: [''],
    newSubCategoryName: [''],
  });

  ngOnInit() {
    this.loadProducts();
    this.loadCategories();
    this.loadSubCategories();

    this.productForm.get('categoryId')?.valueChanges.subscribe((value) => {
      this.isNewCategorySelected.set(value === 'new');

      this.selectedCategoryId.set(value);

      this.productForm.get('subCategoryId')?.setValue('');
    });

    this.productForm.get('subCategoryId')?.valueChanges.subscribe((value) => {
      this.isNewSubCategorySelected.set(value === 'new');
    });
  }

  onImageSelected(event: Event) {
    const input = event.target as HTMLInputElement;

    this.selectedImage = input.files?.[0] || null;
  }

  addProduct() {
    this.message.set('');

    if (this.productForm.invalid) {
      this.productForm.markAllAsTouched();
      return;
    }

    const value = this.productForm.getRawValue();

    if (this.editingProductId()) {
      this.updateExistingProduct(value);
    } else {
      this.createNewProduct(value);
    }
  }

  createNewProduct(value: any) {
    if (!this.selectedImage) {
      this.message.set('Please select image');
      return;
    }

    this.productService
      .addProduct(value, this.selectedImage)
      .subscribe({
        next: () => {
          this.message.set('Product created successfully');

          this.resetForm();

          this.loadProducts();
        },

        error: (err) => {
          console.log(err);

          this.message.set(
            err?.error?.message || 'Could not create product'
          );
        },
      });
  }

  updateExistingProduct(value: any) {
    this.productService
      .updateProduct(
        this.editingProductId()!,
        value,
        this.selectedImage || undefined
      )
      .subscribe({
        next: () => {
          this.message.set('Product updated successfully');

          this.resetForm();

          this.loadProducts();
        },

        error: (err) => {
          console.log(err);

          this.message.set(
            err?.error?.message || 'Could not update product'
          );
        },
      });
  }

  editProduct(product: Product) {
    this.editingProductId.set(product._id);

    this.productForm.patchValue({
      name: product.name,
      desc: product.desc,
      price: product.price,
      stock: product.stock,
      slug: product.slug,

     categoryId:
  typeof product.categoryId === 'string'
    ? product.categoryId
    : (product.categoryId as any)?._id || '',

subCategoryId:
  typeof product.subCategoryId === 'string'
    ? product.subCategoryId
    : (product.subCategoryId as any)?._id || '',
    });

 this.selectedCategoryId.set(
  typeof product.categoryId === 'string'
    ? product.categoryId
    : (product.categoryId as any)?._id || ''
);
  }

  resetForm() {
    this.productForm.reset({
      name: '',
      desc: '',
      price: 0,
      stock: 0,
      slug: '',
      categoryId: '',
      subCategoryId: '',
      newCategoryName: '',
      newSubCategoryName: '',
    });

    this.selectedImage = null;

    this.editingProductId.set(null);
  }

  deleteProduct(id: string) {
    this.productService.deleteProduct(id).subscribe({
      next: () => {
        this.message.set('Product deleted');

        this.loadProducts();
      },

      error: () => {
        this.message.set('Could not delete product');
      },
    });
  }

  private loadProducts() {
    this.productService.getProducts().subscribe({
      next: (products) => {
        this.products.set(products);

        this.isLoading.set(false);
      },

      error: () => {
        this.message.set('Could not load products');

        this.isLoading.set(false);
      },
    });
  }

  private loadCategories() {
    this.categoryService.getCategories().subscribe({
      next: (categories) => {
        this.categories.set(categories);
      },

      error: () => {
        this.message.set('Could not load categories');
      },
    });
  }

  private loadSubCategories() {
    this.subCategoryService.getSubCategories().subscribe({
      next: (subCategories) => {
        this.subCategories.set(subCategories);
      },

      error: () => {
        this.message.set('Could not load subcategories');
      },
    });
  }
}
