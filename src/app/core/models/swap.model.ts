import { TokenSymbol } from './token.model';

export type SwapDirection = 'sell' | 'buy';

export interface SwapFormValue {
  sellToken:  TokenSymbol | null;
  buyToken:   TokenSymbol | null;
  sellAmount: number | null;
  buyAmount:  number | null;
}

export type SwapRequest = Required<Omit<SwapFormValue, 'buyAmount'>> & {
  price: number;
};

export interface SwapResponse {
  readonly txHash: string;
  readonly request: SwapRequest;
  readonly executedPrice: number;
}
