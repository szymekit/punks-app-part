import {Injectable} from '@angular/core';
import {of, delay, Observable} from 'rxjs';
import {Token} from '../models/token.model';

@Injectable({providedIn: 'root'})
export class MockTokenService {
  private readonly tokens: Token[] = [
    {symbol: 'ADA', name: 'Cardano', iconUrl: 'assets/icons/ada.svg', decimals: 18},
    {symbol: 'BTC', name: 'Bitcoin', iconUrl: 'assets/icons/btc.svg', decimals: 8},
    {symbol: 'DASH', name: 'Dash', iconUrl: 'assets/icons/dash.svg', decimals: 8},
    {symbol: 'ETH', name: 'Ethereum', iconUrl: 'assets/icons/eth.svg', decimals: 18},
    {symbol: 'USDT', name: 'Tether', iconUrl: 'assets/icons/usdt.svg', decimals: 6},
    {symbol: 'LTC', name: 'Litecoin', iconUrl: 'assets/icons/ltc.svg', decimals: 8},
    {symbol: 'XRP', name: 'Ripple', iconUrl: 'assets/icons/xrp.svg', decimals: 6},
    {symbol: 'BNB', name: 'Binance Coin', iconUrl: 'assets/icons/bnb.svg', decimals: 18},
    {symbol: 'SOL', name: 'Solana', iconUrl: 'assets/icons/sol.svg', decimals: 9},
  ];

  list(): Observable<Token[]> {
    return of(this.tokens).pipe(delay(300));
  }
}
