import {
  Box,
  Card,
  CardContent,
  Typography,
} from "@mui/material";

import type { Holding } from "../types/portfolioTypes";

interface PortfolioSummaryProps {
  holdings: Holding[];
}

function PortfolioSummary({
  holdings,
}: PortfolioSummaryProps) {
  const totalInvestment = holdings.reduce(
    (total, holding) =>
      total + holding.quantity * holding.averageBuyPrice,
    0
  );

  const currentValue = holdings.reduce(
    (total, holding) =>
      total + holding.quantity * holding.currentPrice,
    0
  );

  const profitLoss = currentValue - totalInvestment;

  const returnPercentage =
    totalInvestment > 0
      ? (profitLoss / totalInvestment) * 100
      : 0;

  const formatCurrency = (value: number) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2,
    }).format(value);

  const summaryItems = [
    {
      title: "Total Investment",
      value: formatCurrency(totalInvestment),
      color: "#173B67",
    },
    {
      title: "Current Value",
      value: formatCurrency(currentValue),
      color: "#173B67",
    },
    {
      title: "Profit / Loss",
      value: formatCurrency(profitLoss),
      color: profitLoss >= 0 ? "#16A34A" : "#DC2626",
    },
    {
      title: "Total Returns",
      value: `${returnPercentage.toFixed(2)}%`,
      color: profitLoss >= 0 ? "#16A34A" : "#DC2626",
    },
  ];

  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: {
          xs: "1fr",
          sm: "repeat(2, 1fr)",
          lg: "repeat(4, 1fr)",
        },
        gap: 2,
      }}
    >
      {summaryItems.map((item) => (
        <Card
          key={item.title}
          elevation={0}
          sx={{
            border: "1px solid #E5E7EB",
            borderRadius: 3,
          }}
        >
          <CardContent sx={{ p: 3 }}>
            <Typography
              variant="body2"
              color="text.secondary"
            >
              {item.title}
            </Typography>

            <Typography
              variant="h5"
              sx={{
                fontWeight: 700,
                mt: 2,
                color: item.color,
              }}
            >
              {item.value}
            </Typography>
          </CardContent>
        </Card>
      ))}
    </Box>
  );
}

export default PortfolioSummary;