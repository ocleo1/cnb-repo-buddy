import './index.less';

import { useState, useEffect } from 'react';
import { Menu, Dropdown, Breadcrumb, Image, MessagePlugin } from 'tdesign-react';
import { UserIcon } from 'tdesign-icons-react';
import { useApp } from '@/contexts/AppContext';
import AppContent from './components/Content';
import { getReposWithFetch } from '@/apis/repositories/get-repos';
import { createHeaders } from '@/request';

import type { MenuValue } from 'tdesign-react';
import type { DtoRepos4User } from '@/interfaces/dto.repos4user';

const { HeadMenu } = Menu;
const { BreadcrumbItem } = Breadcrumb;

const dropdownOptions = [
  {
    content: 'Logout',
    value: 'logout'
  }
];

function App() {
  const { setCnbToken, userInfo, cnbToken } = useApp();
  const [activeMenu, setActiveMenu] = useState<MenuValue>('overview');
  const [selectedRepo, setSelectedRepo] = useState<DtoRepos4User | null>(null);

  useEffect(() => {
    if (!cnbToken) return;

    void getReposWithFetch({ page: 1, page_size: 1, desc: true, status: 'active' }, createHeaders(cnbToken))
      .then(({ result, error }) => {
        if (error) {
          void MessagePlugin.error(`Failed to fetch repos: ${error.message || 'Unknown error'}`);
          return;
        }
        if (result && result.length > 0) {
          setSelectedRepo(result[0]);
        }
      })
      .catch((error) => {
        void MessagePlugin.error(`Error fetching repos: ${error.message || 'Unknown error'}`);
      });
  }, [cnbToken]);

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
            <Dropdown options={dropdownOptions} onClick={() => setCnbToken(null)} trigger="hover">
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
          }
        >
          {selectedRepo?.path ? (
            selectedRepo.path.split('/').map((part, index) => <BreadcrumbItem key={index}>{part}</BreadcrumbItem>)
          ) : (
            <BreadcrumbItem>No repository selected</BreadcrumbItem>
          )}
        </HeadMenu>
      </div>
      <AppContent selectedRepo={selectedRepo} />
    </div>
  );
}

export default App;
