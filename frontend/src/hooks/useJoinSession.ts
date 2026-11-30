import { useCallback } from 'react';
import type { SessionData } from '@astrocast/commons';

import { useOpenSpaceApi } from '@/api/hooks';
import { env } from '@/config/env';
import { useAppDispatch } from '@/redux/hooks';
import { setConnectedSessionId } from '@/redux/local/localSlice';

export function useJoinSession(
  session: SessionData | null | undefined,
  hostPassword: string | null,
  name: string
) {
  const luaApi = useOpenSpaceApi();
  const dispatch = useAppDispatch();

  const joinSession = useCallback(() => {
    if (!luaApi || !session) {
      return;
    }

    luaApi?.astrocast.joinServer(
      env.VITE_WORMHOLE_PORT,
      env.VITE_WORMHOLE_ADDRESS,
      session.roomName,
      session.password,
      hostPassword ?? '',
      name
    );
    dispatch(setConnectedSessionId(session));
  }, [dispatch, luaApi, session, hostPassword, name]);

  return joinSession;
}
