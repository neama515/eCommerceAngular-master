import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TestimonialsDashboard } from './testimonials-dashboard';

describe('TestimonialsDashboard', () => {
  let component: TestimonialsDashboard;
  let fixture: ComponentFixture<TestimonialsDashboard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TestimonialsDashboard],
    }).compileComponents();

    fixture = TestBed.createComponent(TestimonialsDashboard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
