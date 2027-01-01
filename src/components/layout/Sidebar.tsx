import {
  Box,
  Typography,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Divider,
} from "@mui/material";

import DashboardIcon from "@mui/icons-material/Dashboard";
import AccountBalanceWalletIcon from "@mui/icons-material/AccountBalanceWallet";
import ReceiptLongIcon from "@mui/icons-material/ReceiptLong";
import VisibilityIcon from "@mui/icons-material/Visibility";
import AnalyticsIcon from "@mui/icons-material/Analytics";
import PersonIcon from "@mui/icons-material/Person";
import NotificationsActiveIcon from "@mui/icons-material/NotificationsActive";

import { useLocation, useNavigate } from "react-router-dom";
import AssessmentIcon from "@mui/icons-material/Assessment";

const menuItems = [
  {
    label: "Dashboard",
    path: "/dashboard",
    icon: <DashboardIcon />,
  },
  {
    label: "Portfolio",
    path: "/portfolio",
    icon: <AccountBalanceWalletIcon />,
  },
  {
    label: "Transactions",
    path: "/transactions",
    icon: <ReceiptLongIcon />,
  },
  {
    label: "Watchlist",
    path: "/watchlist",
    icon: <VisibilityIcon />,
  },
  {
    label: "Analytics",
    path: "/analytics",
    icon: <AnalyticsIcon />,
  },
  {
    label: "Profile",
    path: "/profile",
    icon: <PersonIcon />,
  },

  {
    label: "Reports",
    path: "/reports",
    icon: <AssessmentIcon />,
  },

  {
    label: "Notifications",
    path: "/notifications",
    icon: <NotificationsActiveIcon />,
  },
];

function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <Box
      sx={{
        width: { xs: 72, md: 250 },
        minHeight: "100vh",
        backgroundColor: "#173B67",
        color: "#FFFFFF",
        p: { xs: 1, md: 2 },
        flexShrink: 0,
      }}
    >
      <Typography
        variant="h5"
        sx={{
          fontWeight: 700,
          p: 2,
          display: { xs: "none", md: "block" },
        }}
      >
        FinTrack
      </Typography>

      <Divider
        sx={{
          borderColor: "#345779",
          mb: 2,
        }}
      />

      <List>
        {menuItems.map((item) => (
          <ListItemButton
            key={item.path}
            selected={location.pathname === item.path}
            onClick={() => navigate(item.path)}
            sx={{
              mb: 1,
              borderRadius: 2,
              color: "#FFFFFF",
              justifyContent: {
                xs: "center",
                md: "flex-start",
              },
              "&.Mui-selected": {
                backgroundColor: "#315982",
              },
              "&.Mui-selected:hover": {
                backgroundColor: "#315982",
              },
              "&:hover": {
                backgroundColor: "#264B73",
              },
            }}
          >
            <ListItemIcon
              sx={{
                color: "#FFFFFF",
                minWidth: { xs: 0, md: 40 },
              }}
            >
              {item.icon}
            </ListItemIcon>

            <ListItemText
              primary={item.label}
              sx={{
                display: {
                  xs: "none",
                  md: "block",
                },
              }}
            />
          </ListItemButton>
        ))}
      </List>
    </Box>
  );
}

export default Sidebar;