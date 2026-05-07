import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewSales } from './view-sales';

describe('ViewSales', () => {
  let component: ViewSales;
  let fixture: ComponentFixture<ViewSales>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ViewSales],
    }).compileComponents();

    fixture = TestBed.createComponent(ViewSales);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
