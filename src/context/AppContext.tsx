import { createContext, useContext, useState, type ReactNode } from 'react';
import type { Friend, SteamUser } from '../types/steam';
import { mockUser, mockFriends } from '../data/mockData';

interface AppState {
  currentUser: SteamUser | null;
  friends: Friend[];
  myList: Friend[];
  login: () => void;
  logout: () => void;
  addToList: (friend: Friend) => void;
  removeFromList: (steamId: string) => void;
  isInList: (steamId: string) => boolean;
}

const AppContext = createContext<AppState | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [currentUser, setCurrentUser] = useState<SteamUser | null>(null);
  const [friends] = useState<Friend[]>(mockFriends);
  const [myList, setMyList] = useState<Friend[]>([]);

  const login = () => setCurrentUser(mockUser);

  const logout = () => {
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

  return (
    <AppContext.Provider value={{ currentUser, friends, myList, login, logout, addToList, removeFromList, isInList }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
