import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import type { Friend, SteamUser, PersonaState } from '../types/steam';

const STEAM_ID_KEY = 'steamId';
const steamIdFromUrl = new URLSearchParams(window.location.search).get('steamId');
if (steamIdFromUrl) localStorage.setItem(STEAM_ID_KEY, steamIdFromUrl);
const activeSteamId = steamIdFromUrl ?? localStorage.getItem(STEAM_ID_KEY);

interface AppState {
  currentUser: SteamUser | null;
  friends: Friend[];
  myList: Friend[];
  login: () => void;
  logout: () => void;
  addToList: (friend: Friend) => void;
  removeFromList: (steamId: string) => void;
  isInList: (steamId: string) => boolean;
  createServer: () => Promise<void>;
}

const AppContext = createContext<AppState | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [currentUser, setCurrentUser] = useState<SteamUser | null>(
    activeSteamId
      ? {
          steamId: activeSteamId,
          personaName: activeSteamId,
          profileUrl: `https://steamcommunity.com/profiles/${activeSteamId}`,
          personaState: 1,
        }
      : null
  );
  const [friends, setFriends] = useState<Friend[]>([]);
  const [myList, setMyList] = useState<Friend[]>([]);

  useEffect(() => {
    if (!activeSteamId) return;
    fetch(`http://127.0.0.1:8080/getPlayersFriendsList?steamId=${activeSteamId}`)
      .then(r => r.json())
      .then((data: any) => {
        const players: any[] = data?.response?.players ?? data?.players ?? [];
        if (!Array.isArray(players)) return;
        setFriends(players.map(p => ({
          steamId: p.steamid,
          personaName: p.personaname,
          profileUrl: p.profileurl,
          personaState: p.personastate as PersonaState,
          realName: p.realname ?? undefined,
          gameExtraInfo: p.gameextrainfo ?? undefined,
          friendSince: 0,
        })));
      })
      .catch(console.error);
    window.history.replaceState({}, '', '/');
  }, []);

  const login = () => {
    const params = new URLSearchParams({
      'openid.ns': 'http://specs.openid.net/auth/2.0',
      'openid.mode': 'checkid_setup',
      'openid.return_to': 'http://127.0.0.1:8080/auth',
      'openid.realm': 'http://127.0.0.1:8080',
      'openid.identity': 'http://specs.openid.net/auth/2.0/identifier_select',
      'openid.claimed_id': 'http://specs.openid.net/auth/2.0/identifier_select',
    });
    window.location.href = `https://steamcommunity.com/openid/login?${params}`;
  };

  const logout = () => {
    localStorage.removeItem(STEAM_ID_KEY);
    setCurrentUser(null);
    setMyList([]);
  };

  const addToList = (friend: Friend) => {
    setMyList(prev =>
      prev.some(f => f.steamId === friend.steamId) ? prev : [...prev, friend]
    );
  };

  const removeFromList = (steamId: string) => {
    setMyList(prev => prev.filter(f => f.steamId !== steamId));
  };

  const isInList = (steamId: string) =>
    myList.some(f => f.steamId === steamId);

  const createServer = async () => {
    await fetch('http://127.0.0.1:8080/createServer', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ steamids: myList.map(f => f.steamId) }),
    });
  };

  return (
    <AppContext.Provider value={{ currentUser, friends, myList, login, logout, addToList, removeFromList, isInList, createServer }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
