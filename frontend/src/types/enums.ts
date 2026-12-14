// The connection state of the website's own OpenSpace API connection.
export enum OpenSpaceConnectionStatus {
  Connected = 'Connected',
  Connecting = 'Connecting',
  Disconnected = 'Disconnected'
}

export enum AuthStatus {
  Authenticated = 'Authenticated',
  Unauthenticated = 'Unauthenticated',
  Initializing = 'Initializing'
}

export enum IconSize {
  xs = 16,
  sm = 20,
  md = 26,
  lg = 32,
  xl = 42
}
