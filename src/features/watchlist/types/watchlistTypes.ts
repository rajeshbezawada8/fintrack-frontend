export type InstrumentType =
  | "STOCK"
  | "MUTUAL_FUND"
  | "ETF";

export interface MarketInstrument {
  id: number;
  name: string;
  symbol: string;
  type: InstrumentType;
  exchange: string;
  currentPrice: number;
  previousClose: number;
}

export interface WatchlistSummary {
  totalItems: number;
  gainers: number;
  losers: number;
  categories: number;
}