import {
  Box,
  Card,
  CardContent,
  Typography,
} from "@mui/material";

import type {
  MarketInstrument,
} from "../types/watchlistTypes";

interface WatchlistSummaryProps {
  instruments: MarketInstrument[];
}

function WatchlistSummary({
  instruments,
}: WatchlistSummaryProps) {

  const gainers = instruments.filter(
    (item) => item.currentPrice > item.previousClose
  ).length;

  const losers = instruments.filter(
    (item) => item.currentPrice < item.previousClose
  ).length;

  const categories = new Set(
    instruments.map((item) => item.type)
  ).size;

  const summaryItems = [
    {
      title: "Watchlist Items",
      value: instruments.length,
      color: "#173B67",
    },
    {
      title: "Daily Gainers",
      value: gainers,
      color: "#16A34A",
    },
    {
      title: "Daily Losers",
      value: losers,
      color: "#DC2626",
    },
    {
      title: "Categories",
      value: categories,
      color: "#8B5CF6",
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
              variant="h4"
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

export default WatchlistSummary;