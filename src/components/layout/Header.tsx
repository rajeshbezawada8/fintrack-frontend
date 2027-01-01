import { useState } from "react";
import type { MouseEvent } from "react";

import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  IconButton,
  Badge,
  Avatar,
  Menu,
  MenuItem,
  Divider,
  ListItemText,
  ListItemAvatar,
  Button,
} from "@mui/material";

import NotificationsIcon from "@mui/icons-material/Notifications";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import LogoutIcon from "@mui/icons-material/Logout";

import { useNavigate } from "react-router-dom";

import { useNotifications } from "../../features/notifications/context/NotificationContext";

const Header = () => {
  const navigate = useNavigate();

  const {
    notifications,
    unreadCount,
    markAsRead,
    markAllAsRead,
  } = useNotifications();

  const [notificationAnchor, setNotificationAnchor] =
    useState<null | HTMLElement>(null);

  const [userAnchor, setUserAnchor] =
    useState<null | HTMLElement>(null);

  const recentNotifications = notifications.slice(0, 5);

  const handleNotificationClick = (
    event: MouseEvent<HTMLElement>
  ) => {
    setNotificationAnchor(event.currentTarget);
  };

  const handleUserClick = (
    event: MouseEvent<HTMLElement>
  ) => {
    setUserAnchor(event.currentTarget);
  };

  const closeMenus = () => {
    setNotificationAnchor(null);
    setUserAnchor(null);
  };

  return (
    <AppBar
      position="static"
      color="inherit"
      elevation={0}
      sx={{
        borderBottom: "1px solid",
        borderColor: "divider",
      }}
    >
      <Toolbar sx={{ justifyContent: "space-between" }}>
        <Typography
          variant="h6"
          sx={{
            fontWeight: 700,
            color: "primary.main",
          }}
        >
          Investment Dashboard
        </Typography>

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 2,
          }}
        >
          {/* Notification Bell */}
          <IconButton onClick={handleNotificationClick}>
            <Badge badgeContent={unreadCount} color="error">
              <NotificationsIcon />
            </Badge>
          </IconButton>

          {/* Notification Dropdown */}
          <Menu
            anchorEl={notificationAnchor}
            open={Boolean(notificationAnchor)}
            onClose={() => setNotificationAnchor(null)}
            slotProps={{
              paper: {
                sx: {
                  width: 360,
                  maxWidth: "90vw",
                },
              },
            }}
          >
            <Box
              sx={{
                px: 2,
                py: 1,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <Typography sx={{ fontWeight: 600 }}>
                Notifications
              </Typography>

              <Button
                size="small"
                onClick={markAllAsRead}
                disabled={unreadCount === 0}
              >
                Mark all read
              </Button>
            </Box>

            <Divider />

            {recentNotifications.length === 0 ? (
              <MenuItem disabled>
                No notifications available
              </MenuItem>
            ) : (
              recentNotifications.map((notification) => (
                <MenuItem
                  key={notification.id}
                  onClick={() => {
                    if (notification.status === "UNREAD") {
                      markAsRead(notification.id);
                    }

                    closeMenus();
                    navigate("/notifications");
                  }}
                  sx={{
                    whiteSpace: "normal",
                    backgroundColor:
                      notification.status === "UNREAD"
                        ? "action.hover"
                        : "transparent",
                  }}
                >
                  <ListItemAvatar>
                    <Avatar
                      sx={{
                        width: 34,
                        height: 34,
                      }}
                    >
                      <NotificationsIcon fontSize="small" />
                    </Avatar>
                  </ListItemAvatar>

                  <ListItemText
                    primary={notification.title}
                    secondary={notification.message}
                    slotProps={{
                      primary: {
                        sx: {
                          fontWeight:
                            notification.status === "UNREAD" ? 700 : 400,
                        },
                      },
                      secondary: {
                        sx: {
                          display: "-webkit-box",
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: "vertical",
                          overflow: "hidden",
                        },
                      },
                    }}
                  />
                </MenuItem>
              ))
            )}

            <Divider />

            <MenuItem
              onClick={() => {
                closeMenus();
                navigate("/notifications");
              }}
              sx={{ justifyContent: "center" }}
            >
              View All Notifications
            </MenuItem>
          </Menu>

          {/* User Avatar */}
          <IconButton onClick={handleUserClick}>
            <Avatar
              sx={{
                width: 38,
                height: 38,
                bgcolor: "secondary.main",
              }}
            >
              U
            </Avatar>
          </IconButton>

          <Typography
            variant="body2"
            sx={{
              fontWeight: 600,
              cursor: "pointer",
            }}
            onClick={handleUserClick}
          >
            User
          </Typography>

          {/* User Dropdown */}
          <Menu
            anchorEl={userAnchor}
            open={Boolean(userAnchor)}
            onClose={() => setUserAnchor(null)}
          >
            <MenuItem
              onClick={() => {
                closeMenus();
                navigate("/profile");
              }}
            >
              <AccountCircleIcon sx={{ mr: 1 }} />
              My Profile
            </MenuItem>

            <Divider />

            <MenuItem
              onClick={() => {
                closeMenus();
                navigate("/login");
              }}
            >
              <LogoutIcon sx={{ mr: 1 }} />
              Logout
            </MenuItem>
          </Menu>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Header;