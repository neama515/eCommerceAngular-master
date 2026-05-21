import { DatePipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

import { Testimonial } from '../../core/models';
import { TestimonialService } from '../../core/services/testimonial.service';

@Component({
  selector: 'app-testimonials',
  imports: [DatePipe, ReactiveFormsModule],
  templateUrl: './testimonials.html',
  styleUrl: './testimonials.css',
})
export class Testimonials {
  private readonly testimonialService = inject(TestimonialService);
  private readonly formBuilder = inject(FormBuilder);

  readonly testimonials = signal<Testimonial[]>([]);
  readonly message = signal('');
  readonly isLoading = signal(true);
  readonly approvedTestimonials = computed(() =>
    this.testimonials().filter((testimonial) => testimonial.status === 'approved'),
  );

  readonly testimonialForm = this.formBuilder.nonNullable.group({
    content: ['', [Validators.required, Validators.minLength(8)]],
    stars: [5, [Validators.required, Validators.min(1), Validators.max(5)]],
  });

  ngOnInit() {
    this.loadTestimonials();
  }

  submit() {
    this.message.set('');

    if (this.testimonialForm.invalid) {
      this.testimonialForm.markAllAsTouched();
      return;
    }

    this.testimonialService
      .createTestimonial(this.testimonialForm.getRawValue())
      .subscribe({
        next: () => {
          this.message.set('Thanks. Your review is pending admin approval.');
          this.testimonialForm.reset({ content: '', stars: 5 });
          this.loadTestimonials();
        },
        error: (error) => {
          this.message.set(
            error?.error?.err ||
              error?.error?.message ||
              'Could not submit testimonial.',
          );
        },
      });
  }

  displayName(testimonial: Testimonial) {
    if (typeof testimonial.userId === 'string') {
      return testimonial.userName || 'Customer';
    }

    return testimonial.userId.name;
  }

  private loadTestimonials() {
    this.testimonialService.getTestimonials().subscribe({
      next: (response) => {
        this.testimonials.set(response.testimonials);
        this.isLoading.set(false);
      },
      error: () => {
        this.message.set('Could not load testimonials.');
        this.isLoading.set(false);
      },
    });
  }
}
