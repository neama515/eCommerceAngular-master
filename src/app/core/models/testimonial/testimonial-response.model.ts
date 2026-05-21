import { Testimonial } from './testimonial.model';

export interface TestimonialResponse {
  message?: string;
  testimonial: Testimonial;
}
