import { Grid, Card, CardContent, Typography } from "@mui/material";
import type { Notification } from "../types/notificationTypes";

interface Props {
  notifications: Notification[];
}

const NotificationSummary = ({ notifications }: Props) => {
  const total = notifications.length;

  const unread = notifications.filter(
    (item) => item.status === "UNREAD"
  ).length;

  const read = notifications.filter(
    (item) => item.status === "READ"
  ).length;

  const cards = [
    { title: "Total Notifications", value: total },
    { title: "Unread", value: unread },
    { title: "Read", value: read },
  ];

  return (
    <Grid container spacing={3}>
      {cards.map((card) => (
        <Grid key={card.title} size={{ xs: 12, sm: 4 }}>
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

export default NotificationSummary;