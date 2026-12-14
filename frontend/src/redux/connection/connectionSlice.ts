import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import { OpenSpaceConnectionStatus } from '@/types/enums';

export interface ConnectionState {
  connectionStatus: OpenSpaceConnectionStatus;
  address: string;
  port: number;
}

const initialState: ConnectionState = {
  connectionStatus: OpenSpaceConnectionStatus.Connecting,
  address: 'localhost',
  port: 4682
};

export const connectionSlice = createSlice({
  name: 'connection',
  initialState,
  reducers: {
    startConnection: (state) => {
      state.connectionStatus = OpenSpaceConnectionStatus.Connecting;
      return state;
    },
    onOpenConnection: (state) => {
      state.connectionStatus = OpenSpaceConnectionStatus.Connected;
      return state;
    },
    onCloseConnection: (state) => {
      state.connectionStatus = OpenSpaceConnectionStatus.Disconnected;
      return state;
    },
    setIpAddress: (state, action: PayloadAction<{ address: string; port: number }>) => {
      state.address = action.payload.address;
      state.port = action.payload.port;
      return state;
    }
  }
});

export const { startConnection, onOpenConnection, onCloseConnection, setIpAddress } =
  connectionSlice.actions;
export const connectionReducer = connectionSlice.reducer;
