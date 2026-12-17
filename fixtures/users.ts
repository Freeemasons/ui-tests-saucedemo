import usersData from '../data/users';

export type UserKey = keyof typeof usersData;

export interface User {
  username: string;
  password: string;
  description?: string;
  role?: string;
}

export const users = usersData as Record<UserKey, User>;

export function getUser(key: UserKey): User {
  return users[key];
}

// Алиас, чтобы работал import { getCredentials } from './users'
export function getCredentials(key: UserKey): User {
  return users[key];
}