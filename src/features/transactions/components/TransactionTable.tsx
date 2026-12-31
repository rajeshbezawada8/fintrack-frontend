import {
  Card,
  CardContent,
  Typography,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  TableContainer,
  Chip,
  Button,
} from "@mui/material";

import type {
  Transaction,
  TransactionType,
  TransactionStatus,
} from "../types/transactionTypes.ts";

interface TransactionTableProps {
  transactions: Transaction[];
  onViewDetails: (transaction: Transaction) => void;
}

function TransactionTable({
  transactions,
  onViewDetails,
}: TransactionTableProps) {

  const formatCurrency = (value: number) =>
    `₹${value.toLocaleString("en-IN", {
      maximumFractionDigits: 2,
    })}`;

  const getTypeColor = (type: TransactionType) => {
    switch (type) {
      case "BUY":
        return "success";

      case "SELL":
        return "error";

      case "DEPOSIT":
        return "info";

      case "WITHDRAWAL":
        return "warning";
    }
  };

  const getStatusColor = (status: TransactionStatus) => {
    switch (status) {
      case "COMPLETED":
        return "success";

      case "PENDING":
        return "warning";

      case "FAILED":
        return "error";
    }
  };

  const formatDate = (date: string) =>
    new Date(`${date}T00:00:00`).toLocaleDateString(
      "en-IN",
      {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }
    );

  return (
    <Card
      elevation={0}
      sx={{
        border: "1px solid #E5E7EB",
        borderRadius: 3,
      }}
    >
      <CardContent sx={{ p: 3 }}>
        <Typography
          variant="h6"
          sx={{
            fontWeight: 600,
            mb: 2,
          }}
        >
          Transaction History
        </Typography>

        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Reference ID</TableCell>
                <TableCell>Asset</TableCell>
                <TableCell>Type</TableCell>
                <TableCell align="right">Amount</TableCell>
                <TableCell>Date</TableCell>
                <TableCell>Status</TableCell>
                <TableCell align="center">Action</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {transactions.map((transaction) => (
                <TableRow key={transaction.id}>

                  <TableCell>
                    <Typography
                      variant="body2"
                      sx={{ fontWeight: 600 }}
                    >
                      {transaction.transactionReference}
                    </Typography>
                  </TableCell>

                  <TableCell>
                    <Typography variant="body2">
                      {transaction.assetName}
                    </Typography>

                    <Typography
                      variant="caption"
                      color="text.secondary"
                    >
                      {transaction.symbol}
                    </Typography>
                  </TableCell>

                  <TableCell>
                    <Chip
                      label={transaction.type}
                      size="small"
                      color={getTypeColor(transaction.type)}
                    />
                  </TableCell>

                  <TableCell align="right">
                    {formatCurrency(transaction.amount)}
                  </TableCell>

                  <TableCell>
                    {formatDate(transaction.date)}
                  </TableCell>

                  <TableCell>
                    <Chip
                      label={transaction.status}
                      size="small"
                      color={getStatusColor(transaction.status)}
                      variant="outlined"
                    />
                  </TableCell>

                  <TableCell align="center">
                    <Button
                      size="small"
                      variant="outlined"
                      onClick={() => onViewDetails(transaction)}
                    >
                      View
                    </Button>
                  </TableCell>

                </TableRow>
              ))}

              {transactions.length === 0 && (
                <TableRow>
                  <TableCell
                    colSpan={7}
                    align="center"
                    sx={{ py: 5 }}
                  >
                    No transactions found.
                  </TableCell>
                </TableRow>
              )}

            </TableBody>
          </Table>
        </TableContainer>
      </CardContent>
    </Card>
  );
}

export default TransactionTable;