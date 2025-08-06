export type TokenSymbol =
  | 'BTC' | 'ETH' | 'USDT' | 'ADA' | 'BNB'
  | 'SOL' | 'LTC' | 'XRP' | 'DASH';

export interface Token {
  readonly symbol: TokenSymbol;
  readonly name: string;
  readonly iconUrl: string;
  readonly decimals: number;
}
