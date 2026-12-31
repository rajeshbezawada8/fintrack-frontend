import { useEffect, useState } from "react";

import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  MenuItem,
  Typography,
} from "@mui/material";

import type {
  MarketInstrument,
} from "../types/watchlistTypes";

interface AddWatchlistDialogProps {
  open: boolean;
  availableInstruments: MarketInstrument[];
  onClose: () => void;
  onAdd: (instrument: MarketInstrument) => void;
}

function AddWatchlistDialog({
  open,
  availableInstruments,
  onClose,
  onAdd,
}: AddWatchlistDialogProps) {

  const [selectedId, setSelectedId] = useState("");

  useEffect(() => {
    if (open) {
      setSelectedId("");
    }
  }, [open]);

  const handleAdd = () => {
    const instrument = availableInstruments.find(
      (item) => item.id === Number(selectedId)
    );

    if (!instrument) {
      return;
    }

    onAdd(instrument);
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
        Add to Watchlist
      </DialogTitle>

      <DialogContent>
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ mb: 3, mt: 1 }}
        >
          Select an instrument you want to monitor.
        </Typography>

        <TextField
          select
          fullWidth
          label="Select Instrument"
          value={selectedId}
          onChange={(event) =>
            setSelectedId(event.target.value)
          }
          disabled={availableInstruments.length === 0}
        >
          {availableInstruments.map((instrument) => (
            <MenuItem
              key={instrument.id}
              value={String(instrument.id)}
            >
              {instrument.name} ({instrument.symbol})
            </MenuItem>
          ))}
        </TextField>

        {availableInstruments.length === 0 && (
          <Typography
            color="text.secondary"
            variant="body2"
            sx={{ mt: 2 }}
          >
            All available instruments are already in your watchlist.
          </Typography>
        )}
      </DialogContent>

      <DialogActions sx={{ p: 3 }}>
        <Button
          color="inherit"
          onClick={onClose}
        >
          Cancel
        </Button>

        <Button
          variant="contained"
          disabled={!selectedId}
          onClick={handleAdd}
        >
          Add Instrument
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default AddWatchlistDialog;