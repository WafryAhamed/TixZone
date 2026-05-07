import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BuyTicket } from './buy-ticket';

describe('BuyTicket', () => {
  let component: BuyTicket;
  let fixture: ComponentFixture<BuyTicket>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [BuyTicket],
    }).compileComponents();

    fixture = TestBed.createComponent(BuyTicket);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
