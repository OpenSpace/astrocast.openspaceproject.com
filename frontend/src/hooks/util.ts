import { useAppSelector } from '@/redux/hooks';
import type { OpenSpaceConnectionStatus } from '@/types/enums';

export function useIsConnectionStatus(status: OpenSpaceConnectionStatus): boolean {
  return useAppSelector((state) => state.connection.connectionStatus) === status;
}
