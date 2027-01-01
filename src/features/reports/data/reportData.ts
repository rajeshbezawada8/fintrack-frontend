import type { ReportRecord } from "../types/reportTypes";

export const reportData: ReportRecord[] = [
  {
    id: 1,
    date: "2026-12-01",
    description: "Reliance Industries - Buy",
    category: "STOCK",
    amount: 15000,
    status: "COMPLETED",
  },
  {
    id: 2,
    date: "2026-12-05",
    description: "TCS - Buy",
    category: "STOCK",
    amount: 12000,
    status: "COMPLETED",
  },
  {
    id: 3,
    date: "2026-12-10",
    description: "HDFC Mutual Fund - Buy",
    category: "MUTUAL_FUND",
    amount: 20000,
    status: "COMPLETED",
  },
  {
    id: 4,
    date: "2026-12-15",
    description: "Infosys - Sell",
    category: "STOCK",
    amount: 8000,
    status: "COMPLETED",
  },
  {
    id: 5,
    date: "2026-12-20",
    description: "Portfolio Deposit",
    category: "DEPOSIT",
    amount: 25000,
    status: "COMPLETED",
  },
  {
    id: 6,
    date: "2026-12-25",
    description: "Government Bond Purchase",
    category: "BOND",
    amount: 10000,
    status: "PENDING",
  },
];