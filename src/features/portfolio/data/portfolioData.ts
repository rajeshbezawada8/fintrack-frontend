import type { Holding } from "../types/portfolioTypes";

export const initialHoldings: Holding[] = [
  {
    id: 1,
    assetName: "Reliance Industries",
    symbol: "RELIANCE",
    assetType: "STOCK",
    quantity: 20,
    averageBuyPrice: 1200,
    currentPrice: 1350,
  },
  {
    id: 2,
    assetName: "Tata Consultancy Services",
    symbol: "TCS",
    assetType: "STOCK",
    quantity: 15,
    averageBuyPrice: 3500,
    currentPrice: 3800,
  },
  {
    id: 3,
    assetName: "HDFC Flexi Cap Fund",
    symbol: "HDFCFLEXI",
    assetType: "MUTUAL_FUND",
    quantity: 100,
    averageBuyPrice: 180,
    currentPrice: 195,
  },
  {
    id: 4,
    assetName: "ICICI Prudential Bluechip",
    symbol: "ICICIBLUE",
    assetType: "MUTUAL_FUND",
    quantity: 150,
    averageBuyPrice: 85,
    currentPrice: 92,
  },
  {
    id: 5,
    assetName: "Government Securities",
    symbol: "GSEC",
    assetType: "BOND",
    quantity: 100,
    averageBuyPrice: 1000,
    currentPrice: 1020,
  },
];