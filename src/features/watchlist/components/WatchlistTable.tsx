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

import DeleteIcon from "@mui/icons-material/Delete";

import type {
  MarketInstrument,
} from "../types/watchlistTypes";

interface WatchlistTableProps {
  instruments: MarketInstrument[];
  onRemove: (id: number) => void;
}

function WatchlistTable({
  instruments,
  onRemove,
}: WatchlistTableProps) {

  const formatCurrency = (value: number) =>
    `₹${value.toLocaleString("en-IN", {
      maximumFractionDigits: 2,
    })}`;

  const getPriceChange = (
    currentPrice: number,
    previousClose: number
  ) => {
    const change = currentPrice - previousClose;

    const percentage =
      previousClose > 0
        ? (change / previousClose) * 100
        : 0;

    return {
      change,
      percentage,
    };
  };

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
          My Watchlist
        </Typography>

        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Instrument</TableCell>
                <TableCell>Category</TableCell>
                <TableCell>Exchange</TableCell>
                <TableCell align="right">
                  Current Price
                </TableCell>
                <TableCell align="right">
                  Previous Close
                </TableCell>
                <TableCell align="right">
                  Daily Change
                </TableCell>
                <TableCell align="center">
                  Action
                </TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {instruments.map((instrument) => {

                const {
                  change,
                  percentage,
                } = getPriceChange(
                  instrument.currentPrice,
                  instrument.previousClose
                );

                const isPositive = change >= 0;

                return (
                  <TableRow key={instrument.id}>

                    <TableCell>
                      <Typography
                        variant="body2"
                        sx={{ fontWeight: 600 }}
                      >
                        {instrument.name}
                      </Typography>

                      <Typography
                        variant="caption"
                        color="text.secondary"
                      >
                        {instrument.symbol}
                      </Typography>
                    </TableCell>

                    <TableCell>
                      <Chip
                        label={instrument.type.replace(
                          "_",
                          " "
                        )}
                        size="small"
                        variant="outlined"
                      />
                    </TableCell>

                    <TableCell>
                      {instrument.exchange}
                    </TableCell>

                    <TableCell align="right">
                      <Typography
                        variant="body2"
                        sx={{ fontWeight: 600 }}
                      >
                        {formatCurrency(
                          instrument.currentPrice
                        )}
                      </Typography>
                    </TableCell>

                    <TableCell align="right">
                      {formatCurrency(
                        instrument.previousClose
                      )}
                    </TableCell>

                    <TableCell align="right">
                      <Typography
                        variant="body2"
                        sx={{
                          fontWeight: 600,
                          color: isPositive
                            ? "success.main"
                            : "error.main",
                        }}
                      >
                        {isPositive ? "+" : ""}
                        {formatCurrency(change)}
                      </Typography>

                      <Typography
                        variant="caption"
                        sx={{
                          color: isPositive
                            ? "success.main"
                            : "error.main",
                        }}
                      >
                        {isPositive ? "+" : ""}
                        {percentage.toFixed(2)}%
                      </Typography>
                    </TableCell>

                    <TableCell align="center">
                      <Button
                        color="error"
                        size="small"
                        startIcon={<DeleteIcon />}
                        onClick={() => onRemove(instrument.id)}
                      >
                        Remove
                      </Button>
                    </TableCell>

                  </TableRow>
                );
              })}

              {instruments.length === 0 && (
                <TableRow>
                  <TableCell
                    colSpan={7}
                    align="center"
                    sx={{ py: 5 }}
                  >
                    No instruments found in your watchlist.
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

export default WatchlistTable;