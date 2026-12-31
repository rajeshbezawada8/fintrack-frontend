export interface MonthlyReturn {
  month: string;
  invested: number;
  portfolioValue: number;
}

export interface AssetAllocation {
  name: string;
  value: number;
}

export interface Performer {
  name: string;
  symbol: string;
  invested: number;
  currentValue: number;
}

export const analyticsSummary = {
  totalInvested: 250000,
  currentValue: 287500,
  totalProfitLoss: 37500,
  returnPercentage: 15,
};

export const monthlyReturns: MonthlyReturn[] = [
  { month: "Jul", invested: 180000, portfolioValue: 190000 },
  { month: "Aug", invested: 190000, portfolioValue: 205000 },
  { month: "Sep", invested: 200000, portfolioValue: 215000 },
  { month: "Oct", invested: 215000, portfolioValue: 230000 },
  { month: "Nov", invested: 230000, portfolioValue: 260000 },
  { month: "Dec", invested: 250000, portfolioValue: 287500 },
];

export const assetAllocation: AssetAllocation[] = [
  { name: "Stocks", value: 150000 },
  { name: "Mutual Funds", value: 100000 },
  { name: "Bonds", value: 37500 },
];

export const topPerformers: Performer[] = [
  {
    name: "Reliance Industries",
    symbol: "RELIANCE",
    invested: 50000,
    currentValue: 62000,
  },
  {
    name: "Tata Consultancy Services",
    symbol: "TCS",
    invested: 40000,
    currentValue: 47000,
  },
  {
    name: "Infosys",
    symbol: "INFY",
    invested: 35000,
    currentValue: 32000,
  },
  {
    name: "HDFC Bank",
    symbol: "HDFCBANK",
    invested: 45000,
    currentValue: 43000,
  },
];