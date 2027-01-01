import { useState } from "react";
import useLocalStorage from "../../../hooks/useLocalStorage";

import {
  Box,
  Typography,
  Snackbar,
  Alert,
} from "@mui/material";

import ProfileInformation from "../components/ProfileInformation";
import EditProfileDialog from "../components/EditProfileDialog";
import AccountPreferencesComponent from "../components/AccountPreferences";

import {
  initialProfile,
  initialPreferences,
} from "../data/profileData";

import type {
  UserProfile,
  AccountPreferences,
} from "../types/profileTypes";

const ProfilePage = () => {
  const [profile, setProfile] =
    useLocalStorage<UserProfile>(
      "fintrack_profile",
      initialProfile
    );

  const [preferences, setPreferences] =
    useLocalStorage<AccountPreferences>(
      "fintrack_preferences",
      initialPreferences
    );

  const [editOpen, setEditOpen] = useState(false);
  const [notificationOpen, setNotificationOpen] = useState(false);

  const handleSaveProfile = (updatedProfile: UserProfile) => {
    setProfile(updatedProfile);
    setEditOpen(false);
    setNotificationOpen(true);
  };

  return (
    <Box>
      <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
        My Profile
      </Typography>

      <Typography color="text.secondary" sx={{ mb: 3 }}>
        Manage your personal information and account preferences.
      </Typography>

      <Box sx={{ display: "grid", gap: 3 }}>
        <ProfileInformation
          profile={profile}
          onEdit={() => setEditOpen(true)}
        />

        <AccountPreferencesComponent
          preferences={preferences}
          onChange={setPreferences}
        />
      </Box>

      <EditProfileDialog
        open={editOpen}
        profile={profile}
        onClose={() => setEditOpen(false)}
        onSave={handleSaveProfile}
      />

      <Snackbar
        open={notificationOpen}
        autoHideDuration={3000}
        onClose={() => setNotificationOpen(false)}
      >
        <Alert
          severity="success"
          onClose={() => setNotificationOpen(false)}
        >
          Profile updated successfully!
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default ProfilePage;