export interface PortfolioSummary {
  totalInvestment: number;
  currentValue: number;
  totalProfitLoss: number;
  returnPercentage: number;
}

export interface PerformanceData {
  month: string;
  value: number;
}

export interface AllocationData {
  name: string;
  value: number;
}

export interface Transaction {
  id: number;
  asset: string;
  type: "BUY" | "SELL";
  amount: number;
  date: string;
  status: "Completed" | "Pending";
}

export const portfolioSummary: PortfolioSummary = {
  totalInvestment: 500000,
  currentValue: 575000,
  totalProfitLoss: 75000,
  returnPercentage: 15,
};

export const performanceData: PerformanceData[] = [
  { month: "Jan", value: 400000 },
  { month: "Feb", value: 420000 },
  { month: "Mar", value: 415000 },
  { month: "Apr", value: 450000 },
  { month: "May", value: 470000 },
  { month: "Jun", value: 460000 },
  { month: "Jul", value: 490000 },
  { month: "Aug", value: 515000 },
  { month: "Sep", value: 530000 },
  { month: "Oct", value: 540000 },
  { month: "Nov", value: 560000 },
  { month: "Dec", value: 575000 },
];

export const allocationData: AllocationData[] = [
  { name: "Stocks", value: 250000 },
  { name: "Mutual Funds", value: 180000 },
  { name: "Bonds", value: 95000 },
  { name: "Cash", value: 50000 },
];

export const recentTransactions: Transaction[] = [
  {
    id: 1,
    asset: "Reliance Industries",
    type: "BUY",
    amount: 15000,
    date: "2026-12-28",
    status: "Completed",
  },
  {
    id: 2,
    asset: "HDFC Mutual Fund",
    type: "BUY",
    amount: 10000,
    date: "2026-12-27",
    status: "Completed",
  },
  {
    id: 3,
    asset: "TCS",
    type: "SELL",
    amount: 8000,
    date: "2026-12-26",
    status: "Completed",
  },
  {
    id: 4,
    asset: "Government Bonds",
    type: "BUY",
    amount: 20000,
    date: "2026-12-24",
    status: "Pending",
  },
];