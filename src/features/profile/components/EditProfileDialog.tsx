import { useEffect, useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Box,
} from "@mui/material";

import type { UserProfile } from "../types/profileTypes";

interface Props {
  open: boolean;
  profile: UserProfile;
  onClose: () => void;
  onSave: (profile: UserProfile) => void;
}

const EditProfileDialog = ({
  open,
  profile,
  onClose,
  onSave,
}: Props) => {
  const [formData, setFormData] = useState<UserProfile>(profile);

  useEffect(() => {
    if (open) {
      setFormData(profile);
    }
  }, [open, profile]);

  const handleChange = (
    field: keyof UserProfile,
    value: string
  ) => {
    setFormData((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const handleSubmit = () => {
    if (!formData.fullName.trim() || !formData.email.trim()) {
      return;
    }

    onSave(formData);
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>Edit Profile</DialogTitle>

      <DialogContent>
        <Box sx={{ display: "grid", gap: 2, mt: 1 }}>
          <TextField
            fullWidth
            label="Full Name"
            value={formData.fullName}
            onChange={(event) =>
              handleChange("fullName", event.target.value)
            }
          />

          <TextField
            fullWidth
            label="Email Address"
            type="email"
            value={formData.email}
            onChange={(event) =>
              handleChange("email", event.target.value)
            }
          />

          <TextField
            fullWidth
            label="Phone Number"
            value={formData.phone}
            onChange={(event) =>
              handleChange("phone", event.target.value)
            }
          />

          <TextField
            fullWidth
            label="Date of Birth"
            type="date"
            value={formData.dateOfBirth}
            onChange={(event) =>
              handleChange("dateOfBirth", event.target.value)
            }
            slotProps={{
              inputLabel: { shrink: true },
            }}
          />

          <TextField
            fullWidth
            label="Address"
            value={formData.address}
            onChange={(event) =>
              handleChange("address", event.target.value)
            }
          />

          <TextField
            fullWidth
            label="City"
            value={formData.city}
            onChange={(event) =>
              handleChange("city", event.target.value)
            }
          />

          <TextField
            fullWidth
            label="Country"
            value={formData.country}
            onChange={(event) =>
              handleChange("country", event.target.value)
            }
          />

          <TextField
            fullWidth
            label="Occupation"
            value={formData.occupation}
            onChange={(event) =>
              handleChange("occupation", event.target.value)
            }
          />
        </Box>
      </DialogContent>

      <DialogActions sx={{ p: 2 }}>
        <Button onClick={onClose}>Cancel</Button>

        <Button variant="contained" onClick={handleSubmit}>
          Save Changes
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default EditProfileDialog;