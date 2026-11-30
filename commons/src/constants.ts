/**
 * The paths of the data stored in the Firebase Realtime Database, shared by the
 * frontend (which subscribes to them directly) and the backend (which reads and
 * writes them).
 */
export const DB_PATHS = {
  sessionData: 'SessionData',
  sessionSecrets: 'SessionSecrets',
  sessionHistory: 'SessionHistory',
  statistics: 'Statistics',
  adminSecret: 'Admin/secret'
} as const;
