import {
  Box,
  TextField,
  MenuItem,
  Button,
} from "@mui/material";

interface Props {
  search: string;
  type: string;
  status: string;
  onSearchChange: (value: string) => void;
  onTypeChange: (value: string) => void;
  onStatusChange: (value: string) => void;
  onReset: () => void;
}

const NotificationFilters = ({
  search,
  type,
  status,
  onSearchChange,
  onTypeChange,
  onStatusChange,
  onReset,
}: Props) => {
  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: {
          xs: "1fr",
          sm: "repeat(2, 1fr)",
          md: "repeat(4, 1fr)",
        },
        gap: 2,
      }}
    >
      <TextField
        fullWidth
        size="small"
        label="Search"
        value={search}
        onChange={(event) => onSearchChange(event.target.value)}
      />

      <TextField
        select
        fullWidth
        size="small"
        label="Notification Type"
        value={type}
        onChange={(event) => onTypeChange(event.target.value)}
      >
        <MenuItem value="ALL">All Types</MenuItem>
        <MenuItem value="TRANSACTION">Transaction</MenuItem>
        <MenuItem value="PORTFOLIO">Portfolio</MenuItem>
        <MenuItem value="MARKET">Market</MenuItem>
        <MenuItem value="ACCOUNT">Account</MenuItem>
      </TextField>

      <TextField
        select
        fullWidth
        size="small"
        label="Status"
        value={status}
        onChange={(event) => onStatusChange(event.target.value)}
      >
        <MenuItem value="ALL">All Status</MenuItem>
        <MenuItem value="READ">Read</MenuItem>
        <MenuItem value="UNREAD">Unread</MenuItem>
      </TextField>

      <Button
        variant="outlined"
        onClick={onReset}
      >
        Reset Filters
      </Button>
    </Box>
  );
};

export default NotificationFilters;