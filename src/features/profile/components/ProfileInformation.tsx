import {
  Avatar,
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  Divider,
} from "@mui/material";

import EditIcon from "@mui/icons-material/Edit";
import type { UserProfile } from "../types/profileTypes";

interface Props {
  profile: UserProfile;
  onEdit: () => void;
}

const ProfileInformation = ({ profile, onEdit }: Props) => {
  const details = [
    { label: "Full Name", value: profile.fullName },
    { label: "Email Address", value: profile.email },
    { label: "Phone Number", value: profile.phone },
    { label: "Date of Birth", value: profile.dateOfBirth },
    { label: "Address", value: profile.address },
    { label: "City", value: profile.city },
    { label: "Country", value: profile.country },
    { label: "Occupation", value: profile.occupation },
  ];

  return (
    <Card>
      <CardContent sx={{ p: 3 }}>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            mb: 3,
          }}
        >
          <Typography variant="h6" sx={{ fontWeight: 600 }}>
            Personal Information
          </Typography>

          <Button
            variant="outlined"
            startIcon={<EditIcon />}
            onClick={onEdit}
          >
            Edit Profile
          </Button>
        </Box>

        <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 3 }}>
          <Avatar
            sx={{
              width: 76,
              height: 76,
              bgcolor: "primary.main",
              fontSize: 28,
            }}
          >
            {profile.fullName.charAt(0).toUpperCase()}
          </Avatar>

          <Box>
            <Typography variant="h6" sx={{ fontWeight: 600 }}>
              {profile.fullName}
            </Typography>
            <Typography color="text.secondary">
              {profile.occupation}
            </Typography>
          </Box>
        </Box>

        <Divider sx={{ mb: 2 }} />

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(2, 1fr)",
            },
            gap: 3,
          }}
        >
          {details.map((detail) => (
            <Box key={detail.label}>
              <Typography variant="body2" color="text.secondary">
                {detail.label}
              </Typography>

              <Typography sx={{ fontWeight: 500, mt: 0.5 }}>
                {detail.value || "-"}
              </Typography>
            </Box>
          ))}
        </Box>
      </CardContent>
    </Card>
  );
};

export default ProfileInformation;