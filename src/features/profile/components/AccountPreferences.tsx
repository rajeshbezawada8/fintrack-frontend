import {
  Card,
  CardContent,
  Typography,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Switch,
  FormControlLabel,
  Divider,
  Box,
} from "@mui/material";

import type { AccountPreferences } from "../types/profileTypes";

interface Props {
  preferences: AccountPreferences;
  onChange: (preferences: AccountPreferences) => void;
}

const AccountPreferencesComponent = ({
  preferences,
  onChange,
}: Props) => {
  return (
    <Card>
      <CardContent sx={{ p: 3 }}>
        <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
          Account Preferences
        </Typography>

        <FormControl fullWidth size="small" sx={{ mb: 3 }}>
          <InputLabel>Preferred Currency</InputLabel>

          <Select
            value={preferences.currency}
            label="Preferred Currency"
            onChange={(event) =>
              onChange({
                ...preferences,
                currency: event.target.value,
              })
            }
          >
            <MenuItem value="INR">INR - Indian Rupee</MenuItem>
            <MenuItem value="USD">USD - US Dollar</MenuItem>
            <MenuItem value="EUR">EUR - Euro</MenuItem>
          </Select>
        </FormControl>

        <Divider sx={{ mb: 2 }} />

        <Box>
          <FormControlLabel
            control={
              <Switch
                checked={preferences.emailNotifications}
                onChange={(event) =>
                  onChange({
                    ...preferences,
                    emailNotifications: event.target.checked,
                  })
                }
              />
            }
            label="Email Notifications"
          />

          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ ml: 2, mb: 2 }}
          >
            Receive account and transaction notifications.
          </Typography>
        </Box>

        <Box>
          <FormControlLabel
            control={
              <Switch
                checked={preferences.marketUpdates}
                onChange={(event) =>
                  onChange({
                    ...preferences,
                    marketUpdates: event.target.checked,
                  })
                }
              />
            }
            label="Market Updates"
          />

          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ ml: 2 }}
          >
            Receive investment and market update notifications.
          </Typography>
        </Box>
      </CardContent>
    </Card>
  );
};

export default AccountPreferencesComponent;