import { useMemo, useState } from "react";

import {
  Box,
  Typography,
  Button,
  Alert,
  Snackbar,
} from "@mui/material";

import RestartAltIcon from "@mui/icons-material/RestartAlt";

import TransactionSummary from "../components/TransactionSummary";

import TransactionFilters from "../components/TransactionFilters";

import TransactionTable from "../components/TransactionTable";

import TransactionDetailsDialog from "../components/TransactionDetailsDialog";

import { initialTransactions } from "../data/transactionData";

import type {
  Transaction,
  TransactionFilters as TransactionFiltersType,
} from "../types/transactionTypes.ts";

function TransactionsPage() {

  const [transactions] = useState<Transaction[]>(
    initialTransactions
  );

  const [filters, setFilters] =
    useState<TransactionFiltersType>({
      search: "",
      type: "ALL",
      status: "ALL",
      fromDate: "",
      toDate: "",
    });

  const [selectedTransaction, setSelectedTransaction] =
    useState<Transaction | null>(null);

  const [notification, setNotification] = useState("");

  const filteredTransactions = useMemo(() => {

    return transactions.filter((transaction) => {

      const searchValue = filters.search
        .trim()
        .toLowerCase();

      const matchesSearch =
        transaction.assetName
          .toLowerCase()
          .includes(searchValue) ||
        transaction.symbol
          .toLowerCase()
          .includes(searchValue) ||
        transaction.transactionReference
          .toLowerCase()
          .includes(searchValue) ||
        transaction.description
          .toLowerCase()
          .includes(searchValue);

      const matchesType =
        filters.type === "ALL" ||
        transaction.type === filters.type;

      const matchesStatus =
        filters.status === "ALL" ||
        transaction.status === filters.status;

      const matchesFromDate =
        !filters.fromDate ||
        transaction.date >= filters.fromDate;

      const matchesToDate =
        !filters.toDate ||
        transaction.date <= filters.toDate;

      return (
        matchesSearch &&
        matchesType &&
        matchesStatus &&
        matchesFromDate &&
        matchesToDate
      );
    });

  }, [transactions, filters]);

  const handleResetFilters = () => {

    setFilters({
      search: "",
      type: "ALL",
      status: "ALL",
      fromDate: "",
      toDate: "",
    });

    setNotification("Filters have been reset.");
  };

  const handleViewDetails = (transaction: Transaction) => {
    setSelectedTransaction(transaction);
  };

  const handleCloseDetails = () => {
    setSelectedTransaction(null);
  };

  const invalidDateRange =
    filters.fromDate !== "" &&
    filters.toDate !== "" &&
    filters.fromDate > filters.toDate;

  return (
    <Box>

      {/* Page Header */}

      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: {
            xs: "flex-start",
            sm: "center",
          },
          flexDirection: {
            xs: "column",
            sm: "row",
          },
          gap: 2,
          mb: 4,
        }}
      >
        <Box>
          <Typography
            variant="h5"
            sx={{
              fontWeight: 700,
            }}
          >
            Transactions
          </Typography>

          <Typography
            color="text.secondary"
            sx={{
              mt: 1,
            }}
          >
            View and track all your financial transactions.
          </Typography>
        </Box>

        <Button
          variant="outlined"
          startIcon={<RestartAltIcon />}
          onClick={handleResetFilters}
        >
          Reset Filters
        </Button>

      </Box>

      {/* Transaction Summary */}

      <Box sx={{ mb: 4 }}>
        <TransactionSummary
          transactions={transactions}
        />
      </Box>

      {/* Transaction Filters */}

      <Box
        sx={{
          mb: 3,
        }}
      >
        <TransactionFilters
          filters={filters}
          onFiltersChange={setFilters}
        />
      </Box>

      {/* Date Range Validation */}

      {invalidDateRange && (
        <Alert
          severity="warning"
          sx={{ mb: 2 }}
        >
          From Date cannot be later than To Date.
        </Alert>
      )}

      {/* Filter Results */}

      <Box sx={{ mb: 2 }}>
        <Typography
          variant="body2"
          color="text.secondary"
        >
          Showing {invalidDateRange ? 0 : filteredTransactions.length} of{" "}
          {transactions.length} transactions
        </Typography>
      </Box>

      {/* Transaction Table */}

      <TransactionTable
        transactions={
          invalidDateRange ? [] : filteredTransactions
        }
        onViewDetails={handleViewDetails}
      />

      {/* Transaction Details */}

      <TransactionDetailsDialog
        open={selectedTransaction !== null}
        transaction={selectedTransaction}
        onClose={handleCloseDetails}
      />

      {/* Notification */}

      <Snackbar
        open={notification !== ""}
        autoHideDuration={3000}
        onClose={() => setNotification("")}
      >
        <Alert
          severity="success"
          onClose={() => setNotification("")}
        >
          {notification}
        </Alert>
      </Snackbar>

    </Box>
  );
}

export default TransactionsPage;