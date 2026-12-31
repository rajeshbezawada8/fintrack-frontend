import {
  Box,
  Paper,
  Typography
} from "@mui/material";

import AccountBalanceWalletIcon
  from "@mui/icons-material/AccountBalanceWallet";

interface AuthLayoutProps {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}

function AuthLayout({
  title,
  subtitle,
  children
}: AuthLayoutProps) {

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#F5F7FA",
        p: 2
      }}
    >
      <Paper
        elevation={0}
        sx={{
          width: "100%",
          maxWidth: 460,
          p: { xs: 3, sm: 5 },
          borderRadius: 3,
          border: "1px solid #E5E7EB"
        }}
      >
        <Box
          sx={{
            textAlign: "center",
            mb: 4
          }}
        >
          <AccountBalanceWalletIcon
            color="primary"
            sx={{ fontSize: 45 }}
          />

          <Typography
            variant="h4"
            color="primary"
            sx={{
              fontWeight: 700,
              mt: 1
            }}
          >
            FinTrack
          </Typography>

          <Typography
            variant="h5"
            sx={{
              fontWeight: 600,
              mt: 3
            }}
          >
            {title}
          </Typography>

          <Typography
            color="text.secondary"
            sx={{ mt: 1 }}
          >
            {subtitle}
          </Typography>
        </Box>

        {children}

      </Paper>
    </Box>
  );
}

export default AuthLayout;