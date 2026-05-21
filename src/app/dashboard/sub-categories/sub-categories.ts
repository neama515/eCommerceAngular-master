import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

import { Category, SubCategory } from '../../core/models';
import { CategoryService } from '../../core/services/category.service';
import { SubCategoryService } from '../../core/services/sub-category.service';

@Component({
  selector: 'app-sub-categories',
  imports: [ReactiveFormsModule],
  templateUrl: './sub-categories.html',
  styleUrl: './sub-categories.css',
})
export class SubCategories {
  private readonly categoryService = inject(CategoryService);
  private readonly subCategoryService = inject(SubCategoryService);
  private readonly formBuilder = inject(FormBuilder);

  readonly categories = signal<Category[]>([]);
  readonly subCategories = signal<SubCategory[]>([]);
  readonly isNewCategorySelected = signal(false);
  readonly isLoading = signal(true);
  readonly message = signal('');

  readonly subCategoryForm = this.formBuilder.nonNullable.group({
    name: ['', [Validators.required]],
    categoryId: ['', [Validators.required]],
    newCategoryName: [''],
  });

  ngOnInit() {
    this.loadCategories();
    this.loadSubCategories();
    this.subCategoryForm.get('categoryId')?.valueChanges.subscribe((value) => {
      this.isNewCategorySelected.set(value === 'new');
    });
  }

  addSubCategory() {
    this.message.set('');

    if (this.subCategoryForm.invalid) {
      this.subCategoryForm.markAllAsTouched();
      return;
    }

    const { newCategoryName, ...value } = this.subCategoryForm.getRawValue();

    if (value.categoryId === 'new') {
      const trimmedCategoryName = newCategoryName.trim();
      if (!trimmedCategoryName) {
        this.message.set('Please enter a name for the new category.');
        return;
      }

      this.categoryService.addCategory({ name: trimmedCategoryName }).subscribe({
        next: (catResponse) => {
          const res = catResponse as any;
          const catId = res._id || res.id || res.category?._id || res.category?.id || res.data?._id || res.data?.id;
          if (catId) {
            this.submitSubCategory(value.name, catId);
          } else {
            this.message.set('Could not retrieve created category information.');
          }
        },
        error: (error) => {
          this.message.set(
            error?.error?.err || error?.error?.message || 'Could not create new category.',
          );
        },
      });
    } else {
      this.submitSubCategory(value.name, value.categoryId);
    }
  }

  private submitSubCategory(name: string, categoryId: string) {
    this.subCategoryService
      .addSubCategory({ name, categoryId })
      .subscribe({
        next: () => {
          this.message.set('Subcategory created.');
          this.subCategoryForm.reset({ name: '', categoryId: '', newCategoryName: '' });
          this.loadSubCategories();
          this.loadCategories();
        },
        error: (error) => {
          this.message.set(
            error?.error?.err ||
              error?.error?.message ||
              'Could not create subcategory.',
          );
        },
      });
  }

  toggleSubCategory(subCategory: SubCategory) {
    const request = subCategory.isActive
      ? this.subCategoryService.deactivateSubCategory(subCategory._id)
      : this.subCategoryService.activateSubCategory(subCategory._id);

    request.subscribe({
      next: () => this.loadSubCategories(),
      error: () => this.message.set('Could not update subcategory status.'),
    });
  }

  deleteSubCategory(id: string) {
    this.subCategoryService.deleteSubCategory(id).subscribe({
      next: () => {
        this.message.set('Subcategory deleted.');
        this.loadSubCategories();
      },
      error: () => this.message.set('Could not delete subcategory.'),
    });
  }

  categoryName(subCategory: SubCategory) {
    return typeof subCategory.categoryId === 'string'
      ? subCategory.categoryId
      : subCategory.categoryId.name;
  }

  private loadCategories() {
    this.categoryService.getCategories().subscribe({
      next: (categories) => this.categories.set(categories),
    });
  }

  private loadSubCategories() {
    this.subCategoryService.getSubCategories().subscribe({
      next: (subCategories) => {
        this.subCategories.set(subCategories);
        this.isLoading.set(false);
      },
      error: () => {
        this.message.set('Could not load subcategories.');
        this.isLoading.set(false);
      },
    });
  }
}
