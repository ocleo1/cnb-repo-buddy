import React, { createContext, useContext, ReactNode } from 'react';

interface TokenContextType {
  cnbToken: string | null;
  setCnbToken: (token: string | null) => void;
}

const TokenContext = createContext<TokenContextType | undefined>(undefined);

interface TokenProviderProps {
  children: ReactNode;
  cnbToken: string | null;
  setCnbToken: (token: string | null) => void;
}

export function TokenProvider({ children, cnbToken, setCnbToken }: TokenProviderProps) {
  return <TokenContext.Provider value={{ cnbToken, setCnbToken }}>{children}</TokenContext.Provider>;
}

export function useToken() {
  const context = useContext(TokenContext);
  if (context === undefined) {
    throw new Error('useToken must be used within a TokenProvider');
  }
  return context;
}
