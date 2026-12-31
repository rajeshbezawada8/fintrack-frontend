import {
  Card,
  CardContent,
  Typography,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
} from "@mui/material";
import { topPerformers } from "../data/analyticsData";

const formatCurrency = (value: number) =>
  `₹${value.toLocaleString("en-IN")}`;

const TopPerformers = () => {
  return (
    <Card>
      <CardContent>
        <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
          Investment Performance
        </Typography>

        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Investment</TableCell>
              <TableCell align="right">Invested</TableCell>
              <TableCell align="right">Current Value</TableCell>
              <TableCell align="right">Profit / Loss</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {topPerformers.map((item) => {
              const profitLoss = item.currentValue - item.invested;

              return (
                <TableRow key={item.symbol}>
                  <TableCell>
                    <Typography sx={{ fontWeight: 600 }}>
                      {item.name}
                    </Typography>
                    <Typography
                      variant="caption"
                      color="text.secondary"
                    >
                      {item.symbol}
                    </Typography>
                  </TableCell>

                  <TableCell align="right">
                    {formatCurrency(item.invested)}
                  </TableCell>

                  <TableCell align="right">
                    {formatCurrency(item.currentValue)}
                  </TableCell>

                  <TableCell
                    align="right"
                    sx={{
                      color: profitLoss >= 0 ? "success.main" : "error.main",
                      fontWeight: 600,
                    }}
                  >
                    {profitLoss >= 0 ? "+" : ""}
                    {formatCurrency(profitLoss)}
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
};

export default TopPerformers;