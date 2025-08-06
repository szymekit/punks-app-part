import { Injectable, signal, effect } from '@angular/core';
import { MarketPriceDataService } from '../data-access/market-price.data';

@Injectable({ providedIn: 'root' })
export class MarketPriceStore {
  private readonly _price = signal<number>(3780);
  readonly price = this._price.asReadonly();

  constructor(api: MarketPriceDataService) {
    effect(() => {
      api.price$.subscribe(this._price.set);
    });
  }
}
