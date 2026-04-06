import { createContext, useContext, ReactNode } from 'react';

import type { DtoUsersResult } from '@/interfaces/dto.usersresult';

interface AppContextType {
  cnbToken: string | null;
  setCnbToken: (token: string | null) => void;
  userInfo: DtoUsersResult | null;
  setUserInfo: (userInfo: DtoUsersResult | null) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

interface AppProviderProps {
  children: ReactNode;
  cnbToken: string | null;
  setCnbToken: (token: string | null) => void;
  userInfo: DtoUsersResult | null;
  setUserInfo: (userInfo: DtoUsersResult | null) => void;
}

export function AppProvider({ children, cnbToken, setCnbToken, userInfo, setUserInfo }: AppProviderProps) {
  return <AppContext.Provider value={{ cnbToken, setCnbToken, userInfo, setUserInfo }}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
