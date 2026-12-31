import { Grid, Card, CardContent, Typography, Box } from "@mui/material";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import AccountBalanceWalletIcon from "@mui/icons-material/AccountBalanceWallet";
import SavingsIcon from "@mui/icons-material/Savings";
import PercentIcon from "@mui/icons-material/Percent";
import { analyticsSummary } from "../data/analyticsData";

const formatCurrency = (value: number) =>
  `₹${value.toLocaleString("en-IN")}`;

const AnalyticsSummary = () => {
  const cards = [
    {
      title: "Total Invested",
      value: formatCurrency(analyticsSummary.totalInvested),
      icon: <AccountBalanceWalletIcon />,
      color: "#1976d2",
    },
    {
      title: "Current Value",
      value: formatCurrency(analyticsSummary.currentValue),
      icon: <SavingsIcon />,
      color: "#2e7d32",
    },
    {
      title: "Total Profit / Loss",
      value: formatCurrency(analyticsSummary.totalProfitLoss),
      icon: <TrendingUpIcon />,
      color: "#2e7d32",
    },
    {
      title: "Total Returns",
      value: `${analyticsSummary.returnPercentage}%`,
      icon: <PercentIcon />,
      color: "#ed6c02",
    },
  ];

  return (
    <Grid container spacing={3}>
      {cards.map((card) => (
        <Grid key={card.title} size={{ xs: 12, sm: 6, md: 3 }}>
          <Card>
            <CardContent>
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <Typography color="text.secondary" variant="body2">
                  {card.title}
                </Typography>
                <Box sx={{ color: card.color }}>{card.icon}</Box>
              </Box>

              <Typography variant="h5" sx={{ fontWeight: 700, mt: 2 }}>
                {card.value}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
};

export default AnalyticsSummary;