export type PersonaState = 0 | 1 | 2 | 3 | 4 | 5 | 6;

export const PERSONA_STATE_LABEL: Record<PersonaState, string> = {
  0: 'Offline',
  1: 'Online',
  2: 'Busy',
  3: 'Away',
  4: 'Snooze',
  5: 'Looking to Trade',
  6: 'Looking to Play',
};

export const PERSONA_STATE_CSS: Record<PersonaState, string> = {
  0: 'offline',
  1: 'online',
  2: 'busy',
  3: 'away',
  4: 'away',
  5: 'online',
  6: 'online',
};

export interface SteamUser {
  steamId: string;
  personaName: string;
  realName?: string;
  profileUrl: string;
  personaState: PersonaState;
  gameExtraInfo?: string;
}

export interface Friend extends SteamUser {
  friendSince: number;
}
