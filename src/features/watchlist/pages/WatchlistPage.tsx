import { useMemo, useState } from "react";

import {
  Box,
  Typography,
  Button,
  TextField,
  MenuItem,
  Snackbar,
  Alert,
} from "@mui/material";

import AddIcon from "@mui/icons-material/Add";

import WatchlistSummary from "../components/WatchlistSummary";

import WatchlistTable from "../components/WatchlistTable";

import AddWatchlistDialog from "../components/AddWatchlistDialog";

import {
  availableInstruments,
  initialWatchlistIds,
} from "../data/watchlistData";

import type {
  MarketInstrument,
  InstrumentType,
} from "../types/watchlistTypes";

function WatchlistPage() {

  const [watchlist, setWatchlist] =
    useState<MarketInstrument[]>(
      availableInstruments.filter((instrument) =>
        initialWatchlistIds.includes(instrument.id)
      )
    );

  const [search, setSearch] = useState("");

  const [activeType, setActiveType] =
    useState<"ALL" | InstrumentType>("ALL");

  const [dialogOpen, setDialogOpen] =
    useState(false);

  const [notification, setNotification] =
    useState("");

  // Search and category filtering

  const filteredWatchlist = useMemo(() => {

    return watchlist.filter((instrument) => {

      const searchValue = search
        .trim()
        .toLowerCase();

      const matchesSearch =
        instrument.name
          .toLowerCase()
          .includes(searchValue) ||
        instrument.symbol
          .toLowerCase()
          .includes(searchValue);

      const matchesType =
        activeType === "ALL" ||
        instrument.type === activeType;

      return matchesSearch && matchesType;
    });

  }, [watchlist, search, activeType]);

  // Instruments not already in watchlist

  const availableToAdd = availableInstruments.filter(
    (instrument) =>
      !watchlist.some(
        (item) => item.id === instrument.id
      )
  );

  // Add instrument

  const handleAddInstrument = (
    instrument: MarketInstrument
  ) => {

    setWatchlist((previous) => {

      const alreadyExists = previous.some(
        (item) => item.id === instrument.id
      );

      if (alreadyExists) {
        return previous;
      }

      return [...previous, instrument];
    });

    setNotification(
      `${instrument.name} added to watchlist.`
    );
  };

  // Remove instrument

  const handleRemoveInstrument = (id: number) => {

    const instrument = watchlist.find(
      (item) => item.id === id
    );

    setWatchlist((previous) =>
      previous.filter((item) => item.id !== id)
    );

    if (instrument) {
      setNotification(
        `${instrument.name} removed from watchlist.`
      );
    }
  };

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
            My Watchlist
          </Typography>

          <Typography
            color="text.secondary"
            sx={{ mt: 1 }}
          >
            Monitor your favourite investments.
          </Typography>
        </Box>

        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => setDialogOpen(true)}
        >
          Add Instrument
        </Button>

      </Box>

      {/* Summary */}

      <Box sx={{ mb: 4 }}>
        <WatchlistSummary
          instruments={watchlist}
        />
      </Box>

      {/* Search and Filter */}

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "2fr 1fr",
          },
          gap: 2,
          mb: 3,
        }}
      >
        <TextField
          fullWidth
          label="Search instruments"
          placeholder="Search by name or symbol"
          value={search}
          onChange={(event) =>
            setSearch(event.target.value)
          }
        />

        <TextField
          select
          fullWidth
          label="Investment Category"
          value={activeType}
          onChange={(event) =>
            setActiveType(
              event.target.value as "ALL" | InstrumentType
            )
          }
        >
          <MenuItem value="ALL">
            All Categories
          </MenuItem>

          <MenuItem value="STOCK">
            Stocks
          </MenuItem>

          <MenuItem value="MUTUAL_FUND">
            Mutual Funds
          </MenuItem>

          <MenuItem value="ETF">
            ETFs
          </MenuItem>
        </TextField>

      </Box>

      {/* Watchlist Table */}

      <WatchlistTable
        instruments={filteredWatchlist}
        onRemove={handleRemoveInstrument}
      />

      {/* Add Dialog */}

      <AddWatchlistDialog
        open={dialogOpen}
        availableInstruments={availableToAdd}
        onClose={() => setDialogOpen(false)}
        onAdd={handleAddInstrument}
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

export default WatchlistPage;