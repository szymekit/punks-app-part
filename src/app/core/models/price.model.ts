import { TokenSymbol } from './token.model';

export interface Price {
  readonly from: TokenSymbol;
  readonly to: TokenSymbol;
  readonly value: number;
  readonly ts: number;
}
