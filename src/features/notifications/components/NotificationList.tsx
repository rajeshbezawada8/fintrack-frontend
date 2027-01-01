import { Box, Typography } from "@mui/material";
import NotificationItem from "./NotificationItem";
import type { Notification } from "../types/notificationTypes";

interface Props {
  notifications: Notification[];
  onToggleRead: (id: number) => void;
  onDelete: (id: number) => void;
}

const NotificationList = ({
  notifications,
  onToggleRead,
  onDelete,
}: Props) => {
  if (notifications.length === 0) {
    return (
      <Box
        sx={{
          textAlign: "center",
          py: 6,
          backgroundColor: "background.paper",
          borderRadius: 2,
        }}
      >
        <Typography color="text.secondary">
          No notifications found.
        </Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ display: "grid", gap: 2 }}>
      {notifications.map((notification) => (
        <NotificationItem
          key={notification.id}
          notification={notification}
          onToggleRead={onToggleRead}
          onDelete={onDelete}
        />
      ))}
    </Box>
  );
};

export default NotificationList;