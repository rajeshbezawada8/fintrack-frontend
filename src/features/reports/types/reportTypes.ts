export type ReportType =
  | "PORTFOLIO"
  | "TRANSACTION"
  | "PROFIT_LOSS";

export interface ReportRecord {
  id: number;
  date: string;
  description: string;
  category: string;
  amount: number;
  status: string;
}

export interface ReportFilters {
  reportType: ReportType;
  fromDate: string;
  toDate: string;
  search: string;
}