import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Box,
  Divider,
  Chip,
} from "@mui/material";

import type { Transaction } from "../types/transactionTypes.ts";

interface TransactionDetailsDialogProps {
  open: boolean;
  transaction: Transaction | null;
  onClose: () => void;
}

function TransactionDetailsDialog({
  open,
  transaction,
  onClose,
}: TransactionDetailsDialogProps) {

  if (!transaction) {
    return null;
  }

  const formatCurrency = (value: number) =>
    `₹${value.toLocaleString("en-IN")}`;

  const details = [
    {
      label: "Transaction Reference",
      value: transaction.transactionReference,
    },
    {
      label: "Asset Name",
      value: transaction.assetName,
    },
    {
      label: "Symbol",
      value: transaction.symbol,
    },
    {
      label: "Transaction Type",
      value: transaction.type,
    },
    {
      label: "Quantity",
      value: transaction.quantity.toString(),
    },
    {
      label: "Price per Unit",
      value: formatCurrency(transaction.price),
    },
    {
      label: "Total Amount",
      value: formatCurrency(transaction.amount),
    },
    {
      label: "Transaction Date",
      value: transaction.date,
    },
    {
      label: "Description",
      value: transaction.description,
    },
  ];

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="sm"
    >
      <DialogTitle>
        Transaction Details
      </DialogTitle>

      <DialogContent>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 3,
          }}
        >
          <Typography
            variant="body2"
            color="text.secondary"
          >
            Transaction Status
          </Typography>

          <Chip
            label={transaction.status}
            color={
              transaction.status === "COMPLETED"
                ? "success"
                : transaction.status === "PENDING"
                  ? "warning"
                  : "error"
            }
          />
        </Box>

        <Divider sx={{ mb: 2 }} />

        {details.map((detail) => (
          <Box
            key={detail.label}
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start",
              gap: 2,
              py: 1.5,
            }}
          >
            <Typography
              variant="body2"
              color="text.secondary"
            >
              {detail.label}
            </Typography>

            <Typography
              variant="body2"
              sx={{
                fontWeight: 600,
                textAlign: "right",
                overflowWrap: "anywhere",
              }}
            >
              {detail.value}
            </Typography>
          </Box>
        ))}
      </DialogContent>

      <DialogActions sx={{ p: 3 }}>
        <Button
          variant="contained"
          onClick={onClose}
        >
          Close
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default TransactionDetailsDialog;