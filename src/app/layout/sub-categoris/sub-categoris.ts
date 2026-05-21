import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { SubCategory } from '../../core/models';
import { SubCategoryService } from '../../core/services/sub-category.service';

@Component({
  selector: 'app-sub-categoris',
  imports: [RouterLink],
  templateUrl: './sub-categoris.html',
  styleUrl: './sub-categoris.css',
})
export class SubCategoris {
  private readonly subCategoryService = inject(SubCategoryService);

  readonly subCategories = signal<SubCategory[]>([]);
  readonly isLoading = signal(true);
  readonly errorMessage = signal('');

  ngOnInit() {
    this.subCategoryService.getSubCategories().subscribe({
      next: (subCategories) => {
        this.subCategories.set(subCategories);
        this.isLoading.set(false);
      },
      error: () => {
        this.errorMessage.set('Could not load subcategories.');
        this.isLoading.set(false);
      },
    });
  }

  categoryName(subCategory: SubCategory) {
    return typeof subCategory.categoryId === 'string'
      ? subCategory.categoryId
      : subCategory.categoryId.name;
  }
}
