import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  IconButton,
  Avatar,
} from "@mui/material";

import NotificationsIcon from "@mui/icons-material/Notifications";

function Header() {
  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        backgroundColor: "#FFFFFF",
        color: "#173B67",
        borderBottom: "1px solid #E5E7EB",
      }}
    >
      <Toolbar
        sx={{
          justifyContent: "space-between",
        }}
      >
        <Typography
          variant="h6"
          sx={{
            fontWeight: 600,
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
          <IconButton
            color="inherit"
            aria-label="Notifications"
          >
            <NotificationsIcon />
          </IconButton>

          <Avatar
            sx={{
              backgroundColor: "#14B8A6",
              width: 36,
              height: 36,
            }}
          >
            U
          </Avatar>

          <Typography
            variant="body2"
            sx={{
              fontWeight: 600,
            }}
          >
            User
          </Typography>
        </Box>
      </Toolbar>
    </AppBar>
  );
}

export default Header;