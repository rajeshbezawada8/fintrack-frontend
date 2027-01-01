
import { useMemo, useState } from "react";
import {
  Box,
  Typography,
  Card,
  CardContent,
} from "@mui/material";

import NotificationSummary from "../components/NotificationSummary";
import NotificationFilters from "../components/NotificationFilters";
import NotificationList from "../components/NotificationList";

import { useNotifications } from "../context/NotificationContext";

const NotificationsPage = () => {
  const {
    notifications,
    markAsRead,
    markAsUnread,
    deleteNotification,
  } = useNotifications();

  const [search, setSearch] = useState("");
  const [type, setType] = useState("ALL");
  const [status, setStatus] = useState("ALL");

  const filteredNotifications = useMemo(() => {
    return notifications.filter((item) => {
      const matchesSearch =
        item.title.toLowerCase().includes(search.toLowerCase()) ||
        item.message.toLowerCase().includes(search.toLowerCase());

      const matchesType =
        type === "ALL" || item.type === type;

      const matchesStatus =
        status === "ALL" || item.status === status;

      return matchesSearch && matchesType && matchesStatus;
    });
  }, [notifications, search, type, status]);

  const handleToggleRead = (id: number) => {
    const selected = notifications.find((item) => item.id === id);

    if (!selected) return;

    if (selected.status === "UNREAD") {
      markAsRead(id);
    } else {
      markAsUnread(id);
    }
  };

  const handleDelete = (id: number) => {
    deleteNotification(id);
  };

  const handleReset = () => {
    setSearch("");
    setType("ALL");
    setStatus("ALL");
  };

  return (
    <Box>
      <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
        Notifications
      </Typography>

      <Typography color="text.secondary" sx={{ mb: 3 }}>
        View and manage your investment and account notifications.
      </Typography>

      <Box sx={{ mb: 3 }}>
        <NotificationSummary notifications={notifications} />
      </Box>

      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
            Filter Notifications
          </Typography>

          <NotificationFilters
            search={search}
            type={type}
            status={status}
            onSearchChange={setSearch}
            onTypeChange={setType}
            onStatusChange={setStatus}
            onReset={handleReset}
          />
        </CardContent>
      </Card>

      <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
        All Notifications ({filteredNotifications.length})
      </Typography>

      <NotificationList
        notifications={filteredNotifications}
        onToggleRead={handleToggleRead}
        onDelete={handleDelete}
      />
    </Box>
  );
};

export default NotificationsPage;