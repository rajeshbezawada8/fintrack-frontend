import { Grid, Card, CardContent, Typography } from "@mui/material";
import type { ReportRecord } from "../types/reportTypes";

interface Props {
  records: ReportRecord[];
}

const formatCurrency = (value: number) =>
  `₹${value.toLocaleString("en-IN")}`;

const ReportSummary = ({ records }: Props) => {
  const totalRecords = records.length;

  const completedRecords = records.filter(
    (item) => item.status === "COMPLETED"
  ).length;

  const pendingRecords = records.filter(
    (item) => item.status === "PENDING"
  ).length;

  const totalAmount = records.reduce(
    (sum, item) => sum + item.amount,
    0
  );

  const cards = [
    { title: "Total Records", value: totalRecords },
    { title: "Completed", value: completedRecords },
    { title: "Pending", value: pendingRecords },
    { title: "Total Amount", value: formatCurrency(totalAmount) },
  ];

  return (
    <Grid container spacing={3}>
      {cards.map((card) => (
        <Grid key={card.title} size={{ xs: 12, sm: 6, md: 3 }}>
          <Card>
            <CardContent>
              <Typography variant="body2" color="text.secondary">
                {card.title}
              </Typography>

              <Typography variant="h5" sx={{ fontWeight: 700, mt: 1 }}>
                {card.value}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
};

export default ReportSummary;