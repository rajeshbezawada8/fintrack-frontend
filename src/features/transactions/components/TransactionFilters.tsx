import {
  Box,
  TextField,
  MenuItem,
} from "@mui/material";

import type {
  TransactionFilters as TransactionFiltersType,
} from "../types/transactionTypes.ts";

interface TransactionFiltersProps {
  filters: TransactionFiltersType;
  onFiltersChange: (
    filters: TransactionFiltersType
  ) => void;
}

function TransactionFilters({
  filters,
  onFiltersChange,
}: TransactionFiltersProps) {

  const updateFilter = (
    field: keyof TransactionFiltersType,
    value: string
  ) => {
    onFiltersChange({
      ...filters,
      [field]: value,
    });
  };

  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: {
          xs: "1fr",
          sm: "repeat(2, 1fr)",
          lg: "2fr 1fr 1fr 1fr 1fr",
        },
        gap: 2,
        mb: 3,
      }}
    >
      <TextField
        fullWidth
        label="Search transactions"
        placeholder="Search by asset or reference"
        value={filters.search}
        onChange={(event) =>
          updateFilter("search", event.target.value)
        }
      />

      <TextField
        select
        fullWidth
        label="Transaction Type"
        value={filters.type}
        onChange={(event) =>
          updateFilter("type", event.target.value)
        }
      >
        <MenuItem value="ALL">All Types</MenuItem>
        <MenuItem value="BUY">Buy</MenuItem>
        <MenuItem value="SELL">Sell</MenuItem>
        <MenuItem value="DEPOSIT">Deposit</MenuItem>
        <MenuItem value="WITHDRAWAL">Withdrawal</MenuItem>
      </TextField>

      <TextField
        select
        fullWidth
        label="Status"
        value={filters.status}
        onChange={(event) =>
          updateFilter("status", event.target.value)
        }
      >
        <MenuItem value="ALL">All Statuses</MenuItem>
        <MenuItem value="COMPLETED">Completed</MenuItem>
        <MenuItem value="PENDING">Pending</MenuItem>
        <MenuItem value="FAILED">Failed</MenuItem>
      </TextField>

      <TextField
        fullWidth
        label="From Date"
        type="date"
        value={filters.fromDate}
        onChange={(event) =>
          updateFilter("fromDate", event.target.value)
        }
        slotProps={{
          inputLabel: {
            shrink: true,
          },
        }}
      />

      <TextField
        fullWidth
        label="To Date"
        type="date"
        value={filters.toDate}
        onChange={(event) =>
          updateFilter("toDate", event.target.value)
        }
        slotProps={{
          inputLabel: {
            shrink: true,
          },
        }}
      />
    </Box>
  );
}

export default TransactionFilters;