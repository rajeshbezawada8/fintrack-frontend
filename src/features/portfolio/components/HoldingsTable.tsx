import {
  Box,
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

import type { Holding } from "../types/portfolioTypes";

interface HoldingsTableProps {
  holdings: Holding[];
  onBuy: (holding: Holding) => void;
  onSell: (holding: Holding) => void;
}

function HoldingsTable({
  holdings,
  onBuy,
  onSell,
}: HoldingsTableProps) {

  const formatCurrency = (value: number) =>
    `₹${value.toLocaleString("en-IN", {
      maximumFractionDigits: 2,
    })}`;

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
          Investment Holdings
        </Typography>

        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Asset</TableCell>
                <TableCell>Category</TableCell>
                <TableCell align="right">Quantity</TableCell>
                <TableCell align="right">
                  Average Buy Price
                </TableCell>
                <TableCell align="right">
                  Current Price
                </TableCell>
                <TableCell align="right">
                  Market Value
                </TableCell>
                <TableCell align="right">
                  Profit / Loss
                </TableCell>
                <TableCell align="center">
                  Actions
                </TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {holdings.map((holding) => {
                const investedValue =
                  holding.quantity *
                  holding.averageBuyPrice;

                const marketValue =
                  holding.quantity *
                  holding.currentPrice;

                const profitLoss =
                  marketValue - investedValue;

                return (
                  <TableRow key={holding.id}>
                    <TableCell>
                      <Typography
                        variant="body2"
                        sx={{ fontWeight: 600 }}
                      >
                        {holding.assetName}
                      </Typography>

                      <Typography
                        variant="caption"
                        color="text.secondary"
                      >
                        {holding.symbol}
                      </Typography>
                    </TableCell>

                    <TableCell>
                      <Chip
                        label={holding.assetType.replace(
                          "_",
                          " "
                        )}
                        size="small"
                        variant="outlined"
                      />
                    </TableCell>

                    <TableCell align="right">
                      {holding.quantity}
                    </TableCell>

                    <TableCell align="right">
                      {formatCurrency(
                        holding.averageBuyPrice
                      )}
                    </TableCell>

                    <TableCell align="right">
                      {formatCurrency(
                        holding.currentPrice
                      )}
                    </TableCell>

                    <TableCell align="right">
                      {formatCurrency(marketValue)}
                    </TableCell>

                    <TableCell align="right">
                      <Typography
                        variant="body2"
                        sx={{
                          fontWeight: 600,
                          color:
                            profitLoss >= 0
                              ? "success.main"
                              : "error.main",
                        }}
                      >
                        {profitLoss >= 0 ? "+" : ""}
                        {formatCurrency(profitLoss)}
                      </Typography>
                    </TableCell>

                    <TableCell align="center">
                      <Box
                        sx={{
                          display: "flex",
                          gap: 1,
                          justifyContent: "center",
                        }}
                      >
                        <Button
                          size="small"
                          variant="contained"
                          onClick={() => onBuy(holding)}
                        >
                          Buy
                        </Button>

                        <Button
                          size="small"
                          variant="outlined"
                          color="error"
                          onClick={() => onSell(holding)}
                        >
                          Sell
                        </Button>
                      </Box>
                    </TableCell>
                  </TableRow>
                );
              })}

              {holdings.length === 0 && (
                <TableRow>
                  <TableCell
                    colSpan={8}
                    align="center"
                  >
                    No investments found.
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

export default HoldingsTable;