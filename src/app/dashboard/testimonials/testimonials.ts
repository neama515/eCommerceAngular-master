import { DatePipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';

import { Testimonial } from '../../core/models';
import { TestimonialService } from '../../core/services/testimonial.service';

@Component({
  selector: 'app-testimonials',
  imports: [DatePipe],
  templateUrl: './testimonials.html',
  styleUrl: './testimonials.css',
})
export class Testimonials {
  private readonly testimonialService = inject(TestimonialService);

  readonly testimonials = signal<Testimonial[]>([]);
  readonly isLoading = signal(true);
  readonly message = signal('');

  ngOnInit() {
    this.loadTestimonials();
  }

  approve(id: string) {
    this.testimonialService.approveTestimonial(id).subscribe({
      next: () => this.loadTestimonials(),
      error: () => this.message.set('Could not approve testimonial.'),
    });
  }

  markViewed(id: string) {
    this.testimonialService.markAsViewed(id).subscribe({
      next: () => this.loadTestimonials(),
      error: () => this.message.set('Could not mark testimonial as viewed.'),
    });
  }

  displayName(testimonial: Testimonial) {
    return typeof testimonial.userId === 'string'
      ? testimonial.userName || 'Customer'
      : testimonial.userId.name;
  }
refuse(id: string) {
  this.testimonialService.refuseTestimonial(id).subscribe({
    next: () => {
      this.loadTestimonials();
    },
  });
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
