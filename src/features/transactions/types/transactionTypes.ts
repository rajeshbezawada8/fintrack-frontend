export type TransactionType =
  | "BUY"
  | "SELL"
  | "DEPOSIT"
  | "WITHDRAWAL";

export type TransactionStatus =
  | "COMPLETED"
  | "PENDING"
  | "FAILED";

export interface Transaction {
  id: number;
  transactionReference: string;
  assetName: string;
  symbol: string;
  type: TransactionType;
  quantity: number;
  price: number;
  amount: number;
  date: string;
  status: TransactionStatus;
  description: string;
}

export interface TransactionFilters {
  search: string;
  type: "ALL" | TransactionType;
  status: "ALL" | TransactionStatus;
  fromDate: string;
  toDate: string;
}