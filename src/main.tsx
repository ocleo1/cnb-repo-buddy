import 'tdesign-react/es/style/index.css';

import { Store } from '@tauri-apps/plugin-store';
import React, { useState, useEffect } from 'react';
import ReactDOM from 'react-dom/client';
import 'tdesign-react/es/_util/react-19-adapter';

import { AppProvider } from './contexts/AppContext';
import Landing from './pages/Landing';
import App from './pages/App';

import type { DtoUsersResult } from './interfaces/dto.usersresult';
import type { DtoRepos4User } from './interfaces/dto.repos4user';

function Root() {
  const [loading, setLoading] = useState(true);
  const [cnbToken, setCnbToken] = useState<string | null>(null);
  const [repoPath, setRepoPath] = useState<string | null>(null);
  const [repoDetails, setRepoDetails] = useState<DtoRepos4User | null>(null);
  const [userInfo, setUserInfo] = useState<DtoUsersResult | null>(null);

  useEffect(() => {
    const checkStoredUser = async () => {
      try {
        const store = await Store.load('store.json');
        const storedToken = await store.get<string>('cnbToken');
        const storedRepoPath = await store.get<string>('repoPath');

        if (storedToken) {
          setCnbToken(storedToken);
        }
        if (storedRepoPath) {
          setRepoPath(storedRepoPath);
        }
      } catch (error) {
        console.error('Failed to load stored token:', error);
      } finally {
        setLoading(false);
      }
    };

    void checkStoredUser();
  }, []);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!cnbToken) {
    return (
      <Landing
        onEnter={setCnbToken}
        setRepoPath={setRepoPath}
        setRepoDetails={setRepoDetails}
        setUserInfo={setUserInfo}
      />
    );
  }

  return (
    <AppProvider
      cnbToken={cnbToken}
      setCnbToken={setCnbToken}
      repoPath={repoPath}
      setRepoPath={setRepoPath}
      repoDetails={repoDetails}
      setRepoDetails={setRepoDetails}
      userInfo={userInfo}
      setUserInfo={setUserInfo}
    >
      <App />
    </AppProvider>
  );
}

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
  <React.StrictMode>
    <Root />
  </React.StrictMode>
);
