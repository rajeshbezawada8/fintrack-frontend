export type AssetType =
  | "STOCK"
  | "MUTUAL_FUND"
  | "BOND";

export interface Holding {
  id: number;
  assetName: string;
  symbol: string;
  assetType: AssetType;
  quantity: number;
  averageBuyPrice: number;
  currentPrice: number;
}

export type InvestmentAction = "BUY" | "SELL";

export interface InvestmentFormData {
  holdingId: number;
  quantity: number;
  price: number;
}