import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SubCategoris } from './sub-categoris';

describe('SubCategoris', () => {
  let component: SubCategoris;
  let fixture: ComponentFixture<SubCategoris>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SubCategoris],
    }).compileComponents();

    fixture = TestBed.createComponent(SubCategoris);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
