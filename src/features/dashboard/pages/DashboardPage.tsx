import {
  Box,
  Typography,
} from "@mui/material";

import SummaryCard from "../components/SummaryCard";
import PortfolioChart from "../components/PortfolioChart";
import AssetAllocation from "../components/AssetAllocation";
import RecentTransactions from "../components/RecentTransactions";

import { portfolioSummary } from "../data/dashboardData";

function DashboardPage() {
  const formatCurrency = (value: number) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(value);

  const summaryCards = [
    {
      title: "Total Investment",
      value: formatCurrency(
        portfolioSummary.totalInvestment
      ),
      subtitle: "Total amount invested",
    },
    {
      title: "Current Value",
      value: formatCurrency(
        portfolioSummary.currentValue
      ),
      subtitle: "Current portfolio value",
    },
    {
      title: "Total Profit / Loss",
      value: formatCurrency(
        portfolioSummary.totalProfitLoss
      ),
      subtitle: "Overall investment gain",
      color: "#16A34A",
    },
    {
      title: "Total Returns",
      value: `${portfolioSummary.returnPercentage}%`,
      subtitle: "Return on investment",
      color: "#16A34A",
    },
  ];

  return (
    <Box>
      <Box
        sx={{
          mb: 4,
        }}
      >
        <Typography
          variant="h5"
          sx={{
            fontWeight: 700,
          }}
        >
          Welcome to FinTrack!
        </Typography>

        <Typography
          color="text.secondary"
          sx={{
            mt: 1,
          }}
        >
          Here's an overview of your investments.
        </Typography>
      </Box>

      {/* Summary Cards */}

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, 1fr)",
            lg: "repeat(4, 1fr)",
          },
          gap: 2,
          mb: 3,
        }}
      >
        {summaryCards.map((card) => (
          <SummaryCard
            key={card.title}
            title={card.title}
            value={card.value}
            subtitle={card.subtitle}
            color={card.color}
          />
        ))}
      </Box>

      {/* Charts */}

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            lg: "2fr 1fr",
          },
          gap: 3,
          mb: 3,
        }}
      >
        <PortfolioChart />

        <AssetAllocation />
      </Box>

      {/* Transactions */}

      <RecentTransactions />
    </Box>
  );
}

export default DashboardPage;