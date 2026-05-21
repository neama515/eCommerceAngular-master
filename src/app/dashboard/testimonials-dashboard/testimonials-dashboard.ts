import { Component, inject, signal } from '@angular/core';

import { Testimonial } from '../../core/models';
import { TestimonialService } from '../../core/services/testimonial.service';

@Component({
  selector: 'app-testimonials-dashboard',
  templateUrl: './testimonials-dashboard.html',
  styleUrl: './testimonials-dashboard.css',
})
export class TestimonialsDashboard {
  private readonly testimonialService = inject(TestimonialService);

  testimonials = signal<Testimonial[]>([]);
  isLoading = signal(true);

  ngOnInit() {
    this.loadTestimonials();
  }

  loadTestimonials() {
    this.testimonialService.getTestimonials().subscribe({
      next: (response) => {
        this.testimonials.set(response.testimonials);
        this.isLoading.set(false);
      },
      error: () => {
        this.isLoading.set(false);
      },
    });
  }

  approve(id: string) {
    this.testimonialService.approveTestimonial(id).subscribe({
      next: () => {
        this.loadTestimonials();
      },
    });
  }

  refuse(id: string) {
    this.testimonialService.refuseTestimonial(id).subscribe({
      next: () => {
        this.loadTestimonials();
      },
    });
  }

  displayName(testimonial: Testimonial) {
    if (typeof testimonial.userId === 'string') {
      return 'Customer';
    }

    return testimonial.userId.name;
  }
}
