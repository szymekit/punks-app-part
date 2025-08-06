import {
  Component, ChangeDetectionStrategy, inject, signal, computed, effect,
} from '@angular/core';
import {
  FormBuilder, Validators, ReactiveFormsModule, AbstractControl, ValidationErrors, FormControl,
} from '@angular/forms';
import {CommonModule} from '@angular/common';
import {TokenSelectModalComponent} from '../../../shared/components/token-select-modal/token-select-modal';
import {TokenAmountInputComponent} from '../../../shared/components/token-amount-input/token-amount-input';
import {SwapService} from '../../../core/services/swap.service';
import {MarketPriceStore} from '../../../core/stores/market-price.store';
import {TokenSymbol, Token} from '../../../core/models/token.model';
import {SwapRequest, SwapResponse} from '../../../core/models/swap.model';
import {MockTokenService} from '../../../core/services/mock-token.sercvice';
import {SwapSummaryModalComponent} from '../../../shared/components/swap-summary-modal/swap-summary-modal';
import {ButtonComponent} from '../../../shared/components/button/button';

@Component({
  selector: 'app-swap-form',
  templateUrl: './swap-form.html',
  styleUrls: ['./swap-form.scss'],
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    TokenSelectModalComponent,
    SwapSummaryModalComponent,
    TokenAmountInputComponent,
    ButtonComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SwapFormComponent {
  private fb = inject(FormBuilder);
  private priceStore = inject(MarketPriceStore);
  private swapSvc = inject(SwapService);
  private tokenService = inject(MockTokenService);

  tokens = signal<Token[]>([]);
  sellToken = signal<TokenSymbol | null>(null);
  buyToken = signal<TokenSymbol | null>(null);
  sellAmount = signal<number | null>(null);
  buyAmount = signal<number | null>(null);
  lastEdited: 'sell' | 'buy' = 'sell';

  form = this.fb.group<{
    sellToken: FormControl<TokenSymbol | null>;
    buyToken:  FormControl<TokenSymbol | null>;
    sellAmount: FormControl<number | null>;
    buyAmount:  FormControl<number | null>;
  }>({
    sellToken: this.fb.control<TokenSymbol | null>(null, Validators.required),
    buyToken:  this.fb.control<TokenSymbol | null>(null, Validators.required),
    sellAmount: this.fb.control<number | null>(0, [Validators.required, Validators.min(0.000001)]),
    buyAmount:  this.fb.control<number | null>(0, [Validators.required, Validators.min(0.000001)]),
  }, { validators: this.sameTokenValidator });

  price = this.priceStore.price;
  priceLabel = computed(() => {
    const sell = this.sellToken() ?? 'ETH';
    const buy = this.buyToken() ?? 'USDC';
    return `1 ${sell} ≈ ${this.price().toFixed(2)} ${buy}`;
  });

  modalOpen = signal(false);
  response = signal<SwapResponse | null>(null);

  constructor() {
    this.tokenService.list().subscribe(this.tokens.set);

    this.form.valueChanges.subscribe(v => {
      this.sellToken.set(v.sellToken as TokenSymbol | null);
      this.buyToken.set(v.buyToken as TokenSymbol | null);
      this.sellAmount.set(v.sellAmount ?? null);
      this.buyAmount.set(v.buyAmount ?? null);
    });

    effect(() => {
      if (!this.sellToken() || !this.buyToken()) return;

      const p = this.price();
      if (!p) return;

      if (this.lastEdited === 'sell' && this.sellAmount()) {
        const newBuy = +(this.sellAmount()! * p).toFixed(6);
        this.form.patchValue({buyAmount: newBuy as number | null}, {emitEvent: false});
        this.buyAmount.set(newBuy);
      }

      if (this.lastEdited === 'buy' && this.buyAmount()) {
        const newSell = +(this.buyAmount()! / p).toFixed(6);
        this.form.patchValue({sellAmount: newSell as number | null}, {emitEvent: false});
        this.sellAmount.set(newSell);
      }
    });
  }

  sameTokenValidator(group: AbstractControl): ValidationErrors | null {
    const s = group.get('sellToken')?.value;
    const b = group.get('buyToken')?.value;
    return s && b && s === b ? {sameToken: true} : null;
  }

  tokenSelected(sym: TokenSymbol): void {
    this.form.patchValue({
      [this.lastEdited === 'sell' ? 'sellToken' : 'buyToken']: sym,
    });
  }

  swapTokens() {
    const prevSellSym = this.sellToken();
    const prevBuySym  = this.buyToken();
    this.sellToken.set(prevBuySym);
    this.buyToken.set(prevSellSym);

    const p = this.price();
    if (this.lastEdited === 'sell') {
      this.form.patchValue({ buyAmount: this.sellAmount()! * p });
    } else {
      this.form.patchValue({ sellAmount: this.buyAmount()! / p });
    }

    this.form.patchValue({
      sellToken: this.sellToken(),
      buyToken:  this.buyToken(),
    }, { emitEvent: false });
  }

  submit(): void {
    if (this.form.invalid) return;

    const req: SwapRequest = {
      sellToken: this.sellToken()!,
      buyToken: this.buyToken()!,
      sellAmount: this.sellAmount()!,
      price: this.price(),
    };

    this.swapSvc.execute(req).subscribe(this.response.set);
  }

  openTokenModal(which: 'sell' | 'buy') {
    this.lastEdited = which;
    this.modalOpen.set(true);
  }
}
