export interface UserProfile {
  id: number;
  fullName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  address: string;
  city: string;
  country: string;
  occupation: string;
}

export interface AccountPreferences {
  currency: string;
  emailNotifications: boolean;
  marketUpdates: boolean;
}