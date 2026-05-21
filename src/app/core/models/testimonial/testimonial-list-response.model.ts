import { Testimonial } from './testimonial.model';

export interface TestimonialListResponse {
  results: number;
  testimonials: Testimonial[];
}
