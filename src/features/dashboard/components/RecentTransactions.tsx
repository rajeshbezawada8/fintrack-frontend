import {
  Card,
  CardContent,
  Typography,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  Chip,
  TableContainer,
} from "@mui/material";

import { recentTransactions } from "../data/dashboardData";

function RecentTransactions() {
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
          Recent Transactions
        </Typography>

        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Asset</TableCell>
                <TableCell>Type</TableCell>
                <TableCell>Amount</TableCell>
                <TableCell>Date</TableCell>
                <TableCell>Status</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {recentTransactions.map((transaction) => (
                <TableRow key={transaction.id}>
                  <TableCell>
                    {transaction.asset}
                  </TableCell>

                  <TableCell>
                    <Chip
                      label={transaction.type}
                      size="small"
                      color={
                        transaction.type === "BUY"
                          ? "success"
                          : "error"
                      }
                    />
                  </TableCell>

                  <TableCell>
                    ₹{transaction.amount.toLocaleString("en-IN")}
                  </TableCell>

                  <TableCell>
                    {transaction.date}
                  </TableCell>

                  <TableCell>
                    <Chip
                      label={transaction.status}
                      size="small"
                      color={
                        transaction.status === "Completed"
                          ? "success"
                          : "warning"
                      }
                      variant="outlined"
                    />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </CardContent>
    </Card>
  );
}

export default RecentTransactions;