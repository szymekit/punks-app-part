import { Injectable } from '@angular/core';
import { of, delay } from 'rxjs';
import { SwapRequest, SwapResponse } from '../models/swap.model';

@Injectable({ providedIn: 'root' })
export class SwapService {
  execute(req: SwapRequest) {
    const res: SwapResponse = {
      txHash: crypto.randomUUID(),
      request: req,
      executedPrice: req.price,
    };
    return of(res).pipe(delay(800));
  }
}
