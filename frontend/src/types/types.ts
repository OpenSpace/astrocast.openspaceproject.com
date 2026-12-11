import type { ReactNode } from 'react';
import type { StatisticData } from '@astrocast/commons';
import type { UserInfo } from 'firebase/auth';

export type AuthUser = Pick<UserInfo, 'uid' | 'displayName' | 'email' | 'photoURL'> & {
  isAdmin: boolean;
  providerIds: string[];
};

export interface Statistics {
  id: string;
  data: StatisticData[];
}

export interface DetailItem {
  label: string;
  value: ReactNode;
}

// The request body of the POST /request-session endpoint.
export type CreateSessionRequest = {
  roomName: string;
  profile: string;
  isPrivate: boolean;
  password?: string | undefined;
  hostPassword: string;
  description?: string | undefined;
  version?: string | undefined;
  keepAlive?: boolean | undefined;
  startDate?: number | undefined;
  endDate?: number | undefined;
};

// The request body of the POST /request-admin-rights endpoint.
export type AdminRightsRequest = {
  uid: string;
  secret: string;
};
