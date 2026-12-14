/**
 * The shared API contract between the Astrocast frontend and the Wormhole backend:
 * the shapes of the data stored in the Firebase Realtime Database.
 */
export type SessionData = {
  id: string;
  active: boolean;
  inactiveTimestamp: number;
  created: number;
  usage: number;
  password: string;
  nPeers: number;
  // Display name of the current host; an empty string when no host has joined.
  currentHost: string;
  roomName: string;
  profile: string;
  isPrivate: boolean;
  owner: string;
  description: string;
  version: string;
  keepAlive: boolean;
  startDate: number;
  endDate: number;
};

export type SessionHistoryData = {
  id: string;
  inactiveTimestamp: number;
  created: number;
  uptime: number;
  usage: number;
  roomName: string;
  owner: string;
  description?: string;
  // Set when the owner removes the session; hidden from users, still visible to admins.
  removedByUser?: boolean;
};

export type StatisticData = {
  nPeers: number;
  timestamp: number;
};
