import {
  Box,
  Card,
  CardContent,
  Typography,
} from "@mui/material";

import type {
  Transaction,
  TransactionStatus,
} from "../types/transactionTypes.ts";

interface TransactionSummaryProps {
  transactions: Transaction[];
}

function TransactionSummary({
  transactions,
}: TransactionSummaryProps) {

  const totalTransactions = transactions.length;

  const getCount = (status: TransactionStatus) =>
    transactions.filter(
      (transaction) => transaction.status === status
    ).length;

  const summaryItems = [
    {
      title: "Total Transactions",
      value: totalTransactions,
      color: "#173B67",
    },
    {
      title: "Completed",
      value: getCount("COMPLETED"),
      color: "#16A34A",
    },
    {
      title: "Pending",
      value: getCount("PENDING"),
      color: "#F59E0B",
    },
    {
      title: "Failed",
      value: getCount("FAILED"),
      color: "#DC2626",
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

export default TransactionSummary;