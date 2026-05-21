import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { TestimonialService } from '../../core/services/testimonial.service';

@Component({
  selector: 'app-testimonial-form',
  imports: [FormsModule],
  templateUrl: './testimonial-form.html',
  styleUrl: './testimonial-form.css',
})
export class TestimonialForm {
  private readonly testimonialService = inject(TestimonialService);

  content = signal('');
  stars = signal(5);

  isLoading = signal(false);
  successMessage = signal('');
  errorMessage = signal('');

  submit() {
    this.successMessage.set('');
    this.errorMessage.set('');

    if (!this.content().trim()) {
      this.errorMessage.set('Please write your feedback');
      return;
    }

    this.isLoading.set(true);

    this.testimonialService
      .createTestimonial({
        content: this.content(),
        stars: this.stars(),
      })
      .subscribe({
        next: () => {
          this.successMessage.set(
            'Your testimonial was submitted and waiting for admin approval.',
          );

          this.content.set('');
          this.stars.set(5);

          this.isLoading.set(false);
        },

        error: (err) => {
   console.log(err);

this.errorMessage.set(
  err.error?.message ||
  err.message ||
  'Something went wrong'
);

          this.isLoading.set(false);
        },
      });
  }
}
