import 'tdesign-react/es/style/index.css';
import './i18n';

import { Store } from '@tauri-apps/plugin-store';
import React, { useState, useEffect } from 'react';
import ReactDOM from 'react-dom/client';
import 'tdesign-react/es/_util/react-19-adapter';

import { AppProvider } from './contexts/AppContext';
import { loadPersistedLanguage } from './helpers/language';
import Landing from './pages/Landing';
import App from './pages/App';
import { getUserInfoWithFetch } from './apis/users/get-user-info';
import { getByIdWithFetch } from './apis/repositories/get-by-id';
import { createHeaders } from './request';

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

        await loadPersistedLanguage();

        if (storedToken && storedRepoPath) {
          // Re-fetch user and repo details to restore full app state on reopen
          const [userResult, repoResult] = await Promise.all([
            getUserInfoWithFetch(createHeaders(storedToken)),
            getByIdWithFetch(storedRepoPath, createHeaders(storedToken))
          ]);

          if (userResult.error === null && userResult.result) {
            setUserInfo(userResult.result);
          }

          if (repoResult.error === null && repoResult.result) {
            setRepoDetails(repoResult.result);
          }

          // Only restore session if token is still valid
          if (userResult.status !== 401) {
            setCnbToken(storedToken);
            setRepoPath(storedRepoPath);
          } else {
            // Token expired — clear stored credentials
            await store.delete('cnbToken');
            await store.delete('repoPath');
            await store.save();
          }
        } else if (storedToken) {
          setCnbToken(storedToken);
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
