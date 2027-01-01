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
} from "@mui/material";
import type { ReportRecord } from "../types/reportTypes";

interface Props {
  records: ReportRecord[];
}

const formatCurrency = (value: number) =>
  `₹${value.toLocaleString("en-IN")}`;

const ReportTable = ({ records }: Props) => {
  return (
    <Card>
      <CardContent>
        <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
          Report Details
        </Typography>

        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Date</TableCell>
              <TableCell>Description</TableCell>
              <TableCell>Category</TableCell>
              <TableCell align="right">Amount</TableCell>
              <TableCell>Status</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {records.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} align="center">
                  No records found
                </TableCell>
              </TableRow>
            ) : (
              records.map((record) => (
                <TableRow key={record.id}>
                  <TableCell>{record.date}</TableCell>
                  <TableCell>{record.description}</TableCell>
                  <TableCell>{record.category}</TableCell>
                  <TableCell align="right">
                    {formatCurrency(record.amount)}
                  </TableCell>
                  <TableCell>
                    <Chip
                      size="small"
                      label={record.status}
                      color={
                        record.status === "COMPLETED"
                          ? "success"
                          : "warning"
                      }
                    />
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
};

export default ReportTable;