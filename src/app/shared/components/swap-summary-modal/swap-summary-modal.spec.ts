import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SwapSummaryModal } from './swap-summary-modal';

describe('SwapSummaryModal', () => {
  let component: SwapSummaryModal;
  let fixture: ComponentFixture<SwapSummaryModal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SwapSummaryModal]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SwapSummaryModal);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
