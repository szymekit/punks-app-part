import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TokenSelectModal } from './token-select-modal';

describe('TokenSelectModal', () => {
  let component: TokenSelectModal;
  let fixture: ComponentFixture<TokenSelectModal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TokenSelectModal]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TokenSelectModal);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
