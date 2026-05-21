import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

import { Category } from '../../core/models';
import { CategoryService } from '../../core/services/category.service';

@Component({
  selector: 'app-categories',
  imports: [ReactiveFormsModule],
  templateUrl: './categories.html',
  styleUrl: './categories.css',
})
export class Categories {
  private readonly categoryService = inject(CategoryService);
  private readonly formBuilder = inject(FormBuilder);

  readonly categories = signal<Category[]>([]);
  readonly isLoading = signal(true);
  readonly message = signal('');

  readonly categoryForm = this.formBuilder.nonNullable.group({
    name: ['', [Validators.required]],
  });

  ngOnInit() {
    this.loadCategories();
  }

  addCategory() {
    this.message.set('');

    if (this.categoryForm.invalid) {
      this.categoryForm.markAllAsTouched();
      return;
    }

    this.categoryService.addCategory(this.categoryForm.getRawValue()).subscribe({
      next: () => {
        this.message.set('Category created.');
        this.categoryForm.reset({ name: '' });
        this.loadCategories();
      },
      error: (error) => {
        this.message.set(
          error?.error?.err || error?.error?.message || 'Could not create category.',
        );
      },
    });
  }

  toggleCategory(category: Category) {
    const request = category.isActive
      ? this.categoryService.deactivateCategory(category._id)
      : this.categoryService.activateCategory(category._id);

    request.subscribe({
      next: () => this.loadCategories(),
      error: () => this.message.set('Could not update category status.'),
    });
  }

  deleteCategory(id: string) {
    this.categoryService.deleteCategory(id).subscribe({
      next: () => {
        this.message.set('Category deleted.');
        this.loadCategories();
      },
      error: () => this.message.set('Could not delete category.'),
    });
  }

  private loadCategories() {
    this.categoryService.getCategories().subscribe({
      next: (categories) => {
        this.categories.set(categories);
        this.isLoading.set(false);
      },
      error: () => {
        this.message.set('Could not load categories.');
        this.isLoading.set(false);
      },
    });
  }
}
