import type {
  UserProfile,
  AccountPreferences,
} from "../types/profileTypes";

export const initialProfile: UserProfile = {
  id: 1,
  fullName: "John Doe",
  email: "john.doe@example.com",
  phone: "9876543210",
  dateOfBirth: "1995-05-15",
  address: "123 Main Street",
  city: "Hyderabad",
  country: "India",
  occupation: "Software Engineer",
};

export const initialPreferences: AccountPreferences = {
  currency: "INR",
  emailNotifications: true,
  marketUpdates: false,
};