import 'tdesign-react/es/style/index.css';

import { Store } from '@tauri-apps/plugin-store';
import React, { useState, useEffect } from 'react';
import ReactDOM from 'react-dom/client';
import 'tdesign-react/es/_util/react-19-adapter';

import { TokenProvider } from './contexts/TokenContext';
import Landing from './pages/Landing';
import App from './pages/App';

function Root() {
  const [loading, setLoading] = useState(true);
  const [cnbToken, setCnbToken] = useState<string | null>(null);

  useEffect(() => {
    const checkStoredUser = async () => {
      try {
        const store = await Store.load('store.json');
        const storedToken = await store.get<string>('cnbToken');

        if (storedToken) {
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
    return <Landing onEnter={setCnbToken} />;
  }

  return (
    <TokenProvider cnbToken={cnbToken} setCnbToken={setCnbToken}>
      <App />
    </TokenProvider>
  );
}

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
  <React.StrictMode>
    <Root />
  </React.StrictMode>
);
