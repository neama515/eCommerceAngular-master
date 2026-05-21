import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

import {
  Testimonial,
  TestimonialFormValue,
  TestimonialListResponse,
  TestimonialResponse,
} from '../models';

@Injectable({
  providedIn: 'root',
})
export class TestimonialService {
  private readonly apiUrl = 'http://localhost:3000/api/v1/testimonials';

  constructor(private readonly http: HttpClient) {}


  getTestimonials() {
    return this.http.get<TestimonialListResponse>(this.apiUrl);
  }
  getApprovedTestimonials() {
  return this.http.get<{
    testimonials: Testimonial[];
  }>(`${this.apiUrl}/approved`);
}
  createTestimonial(value: TestimonialFormValue) {
    return this.http.post<TestimonialResponse>(this.apiUrl, value);
  }

  approveTestimonial(id: string) {
    return this.http.patch<TestimonialResponse>(`${this.apiUrl}/${id}/approve`, {});
  }


refuseTestimonial(id: string) {
  return this.http.patch(
    `${this.apiUrl}/${id}/refuse`,
    {}
  );
}

  markAsViewed(id: string) {
    return this.http.patch<TestimonialResponse>(`${this.apiUrl}/${id}/viewed`, {});
  }
}
