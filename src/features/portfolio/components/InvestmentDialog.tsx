import { useEffect, useState } from "react";

import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Typography,
  Box,
} from "@mui/material";

import type {
  Holding,
  InvestmentAction,
  InvestmentFormData,
} from "../types/portfolioTypes";

interface InvestmentDialogProps {
  open: boolean;
  action: InvestmentAction;
  holding: Holding | null;
  onClose: () => void;
  onSubmit: (data: InvestmentFormData) => void;
}

function InvestmentDialog({
  open,
  action,
  holding,
  onClose,
  onSubmit,
}: InvestmentDialogProps) {

  const [quantity, setQuantity] = useState("1");
  const [price, setPrice] = useState("0");
  const [error, setError] = useState("");

  useEffect(() => {
    if (open && holding) {
      setQuantity("1");
      setPrice(String(holding.currentPrice));
      setError("");
    }
  }, [open, holding]);

  const handleSubmit = () => {
    const quantityValue = Number(quantity);
    const priceValue = Number(price);

    if (
      !Number.isInteger(quantityValue) ||
      quantityValue <= 0
    ) {
      setError("Enter a valid positive whole quantity.");
      return;
    }

    if (
      !Number.isFinite(priceValue) ||
      priceValue <= 0
    ) {
      setError("Enter a valid price greater than zero.");
      return;
    }

    if (
      action === "SELL" &&
      holding &&
      quantityValue > holding.quantity
    ) {
      setError("Sell quantity cannot exceed available units.");
      return;
    }

    if (!holding) {
      return;
    }

    onSubmit({
      holdingId: holding.id,
      quantity: quantityValue,
      price: priceValue,
    });

    onClose();
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="sm"
    >
      <DialogTitle>
        {action === "BUY"
          ? "Buy Investment"
          : "Sell Investment"}
      </DialogTitle>

      <DialogContent>
        {holding && (
          <Box
            sx={{
              mb: 3,
              mt: 1,
            }}
          >
            <Typography
              variant="body2"
              color="text.secondary"
            >
              Selected Investment
            </Typography>

            <Typography
              variant="h6"
              sx={{ fontWeight: 600 }}
            >
              {holding.assetName}
            </Typography>

            <Typography
              variant="caption"
              color="text.secondary"
            >
              Available quantity: {holding.quantity}
            </Typography>
          </Box>
        )}

        <TextField
          fullWidth
          label="Quantity"
          type="number"
          value={quantity}
          onChange={(event) => {
            setQuantity(event.target.value);
            setError("");
          }}
          sx={{ mb: 2 }}
          slotProps={{
            htmlInput: {
              min: 1,
              step: 1,
            },
          }}
        />

        <TextField
          fullWidth
          label="Price per unit (₹)"
          type="number"
          value={price}
          onChange={(event) => {
            setPrice(event.target.value);
            setError("");
          }}
          slotProps={{
            htmlInput: {
              min: 0.01,
              step: "any",
            },
          }}
        />

        {error && (
          <Typography
            color="error"
            variant="body2"
            sx={{ mt: 1 }}
          >
            {error}
          </Typography>
        )}

      </DialogContent>

      <DialogActions sx={{ p: 3 }}>
        <Button
          onClick={onClose}
          color="inherit"
        >
          Cancel
        </Button>

        <Button
          variant="contained"
          color={
            action === "BUY" ? "primary" : "error"
          }
          onClick={handleSubmit}
        >
          Confirm {action}
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default InvestmentDialog;