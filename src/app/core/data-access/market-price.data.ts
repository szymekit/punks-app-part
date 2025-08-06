import { Injectable } from '@angular/core';
import { interval, map, shareReplay } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class MarketPriceDataService {
  price$ = interval(500).pipe(
    map(() => {
      const raw = 3770 + Math.random() * 20;
      return Math.round(raw * 10000) / 10000;
    }),
    shareReplay({ bufferSize: 1, refCount: true }),
  );
}
