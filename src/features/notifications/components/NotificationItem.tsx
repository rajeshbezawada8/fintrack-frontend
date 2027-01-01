import {
  Box,
  Card,
  CardContent,
  Typography,
  Chip,
  Button,
} from "@mui/material";

import type { Notification } from "../types/notificationTypes";

interface Props {
  notification: Notification;
  onToggleRead: (id: number) => void;
  onDelete: (id: number) => void;
}

const NotificationItem = ({
  notification,
  onToggleRead,
  onDelete,
}: Props) => {
  const formattedDate = new Date(
    notification.createdAt
  ).toLocaleString("en-IN");

  return (
    <Card
      sx={{
        borderLeft: notification.status === "UNREAD"
          ? "4px solid"
          : "4px solid transparent",
        borderLeftColor:
          notification.status === "UNREAD"
            ? "primary.main"
            : "transparent",
      }}
    >
      <CardContent
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: { xs: "flex-start", sm: "center" },
          flexDirection: { xs: "column", sm: "row" },
          gap: 2,
        }}
      >
        <Box sx={{ flex: 1 }}>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
              flexWrap: "wrap",
              mb: 1,
            }}
          >
            <Typography sx={{ fontWeight: 600 }}>
              {notification.title}
            </Typography>

            <Chip
              size="small"
              label={notification.status}
              color={
                notification.status === "UNREAD"
                  ? "primary"
                  : "default"
              }
            />

            <Chip
              size="small"
              label={notification.type}
              variant="outlined"
            />
          </Box>

          <Typography variant="body2" color="text.secondary">
            {notification.message}
          </Typography>

          <Typography
            variant="caption"
            color="text.secondary"
            sx={{ display: "block", mt: 1 }}
          >
            {formattedDate}
          </Typography>
        </Box>

        <Box sx={{ display: "flex", gap: 1 }}>
          <Button
            size="small"
            onClick={() => onToggleRead(notification.id)}
          >
            {notification.status === "UNREAD"
              ? "Mark Read"
              : "Mark Unread"}
          </Button>

          <Button
            size="small"
            color="error"
            onClick={() => onDelete(notification.id)}
          >
            Delete
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
};

export default NotificationItem;