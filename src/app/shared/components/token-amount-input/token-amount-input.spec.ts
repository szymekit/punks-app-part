import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TokenAmountInput } from './token-amount-input';

describe('TokenAmountInput', () => {
  let component: TokenAmountInput;
  let fixture: ComponentFixture<TokenAmountInput>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TokenAmountInput]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TokenAmountInput);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
