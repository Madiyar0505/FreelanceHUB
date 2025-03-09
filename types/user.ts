export interface UserSettings {
  emailNotifications: boolean;
  projectUpdates: boolean;
  marketingEmails: boolean;
  language: string;
  timezone: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  phone: string;
  company?: string;
  createdAt: string;
  settings: UserSettings;
}

export type UserWithoutPassword = Omit<User, 'password'>; 