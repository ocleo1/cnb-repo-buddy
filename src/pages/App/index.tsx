import './index.less';

import { Store } from '@tauri-apps/plugin-store';
import { useState, useCallback } from 'react';
import { Menu, Dropdown, Breadcrumb, Image } from 'tdesign-react';
import { UserIcon } from 'tdesign-icons-react';
import { useApp } from '@/contexts/AppContext';
import { useTranslation } from 'react-i18next';
import AppContent from './Content';
import LanguageSwitcher from './components/LanguageSwitcher';

import type { MenuValue } from 'tdesign-react';

const { HeadMenu } = Menu;
const { BreadcrumbItem } = Breadcrumb;

function App() {
  const { t } = useTranslation();
  const { setCnbToken, setRepoPath, setRepoDetails, setUserInfo, userInfo, repoDetails } = useApp();
  const [activeMenu, setActiveMenu] = useState<MenuValue>('overview');

  const dropdownOptions = [{ content: t('app.logout'), value: 'logout' }];

  const handleLogout = useCallback(async () => {
    const store = await Store.load('store.json');
    await store.delete('cnbToken');
    await store.delete('repoPath');
    await store.save();
    setRepoDetails(null);
    setRepoPath(null);
    setUserInfo(null);
    setCnbToken(null);
  }, [setCnbToken, setRepoDetails, setRepoPath, setUserInfo]);

  return (
    <div className="app-container">
      <div className="app-menu">
        <HeadMenu
          value={activeMenu}
          onChange={(value) => setActiveMenu(value)}
          theme="light"
          logo={
            <img src="https://docs.cnb.cool/images/logo/640/Symbol-Color.png" alt="CNB Logo" width="36" height="36" />
          }
          operations={
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <LanguageSwitcher />
              <Dropdown options={dropdownOptions} onClick={() => void handleLogout()} trigger="hover">
                {userInfo?.avatar ? (
                  <Image
                    src={userInfo.avatar}
                    alt={userInfo.username || 'User'}
                    shape="circle"
                    style={{ width: 32, height: 32, cursor: 'pointer' }}
                  />
                ) : (
                  <UserIcon size={16} />
                )}
              </Dropdown>
            </div>
          }
        >
          {repoDetails?.path ? (
            repoDetails.path.split('/').map((part, index) => <BreadcrumbItem key={index}>{part}</BreadcrumbItem>)
          ) : (
            <BreadcrumbItem>{t('app.noRepoSelected')}</BreadcrumbItem>
          )}
        </HeadMenu>
      </div>
      <AppContent selectedRepo={repoDetails} />
    </div>
  );
}

export default App;
