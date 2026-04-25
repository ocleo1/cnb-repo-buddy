import { createContext, useContext, ReactNode } from 'react';

import type { DtoUsersResult } from '@/interfaces/dto.usersresult';
import type { DtoRepos4User } from '@/interfaces/dto.repos4user';

interface AppContextType {
  cnbToken: string | null;
  setCnbToken: (token: string | null) => void;
  repoPath: string | null;
  setRepoPath: (repoPath: string | null) => void;
  repoDetails: DtoRepos4User | null;
  setRepoDetails: (repoDetails: DtoRepos4User | null) => void;
  userInfo: DtoUsersResult | null;
  setUserInfo: (userInfo: DtoUsersResult | null) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

interface AppProviderProps {
  children: ReactNode;
  cnbToken: string | null;
  setCnbToken: (token: string | null) => void;
  repoPath: string | null;
  setRepoPath: (repoPath: string | null) => void;
  repoDetails: DtoRepos4User | null;
  setRepoDetails: (repoDetails: DtoRepos4User | null) => void;
  userInfo: DtoUsersResult | null;
  setUserInfo: (userInfo: DtoUsersResult | null) => void;
}

export function AppProvider({
  children,
  cnbToken,
  setCnbToken,
  repoPath,
  setRepoPath,
  repoDetails,
  setRepoDetails,
  userInfo,
  setUserInfo
}: AppProviderProps) {
  return (
    <AppContext.Provider
      value={{ cnbToken, setCnbToken, repoPath, setRepoPath, repoDetails, setRepoDetails, userInfo, setUserInfo }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
