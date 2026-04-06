import './index.less';

import { useState } from 'react';
import { Menu, Dropdown, Breadcrumb, Image } from 'tdesign-react';
import { AppIcon, ViewListIcon, FolderIcon, SettingIcon, UserIcon } from 'tdesign-icons-react';
import reactLogo from '../../assets/react.svg';
import { useApp } from '../../contexts/AppContext';

import type { MenuValue } from 'tdesign-react';

const { HeadMenu } = Menu;
const { BreadcrumbItem } = Breadcrumb;

const dropdownOptions = [
  {
    content: 'Logout',
    value: 'logout'
  }
];

function App() {
  const { setCnbToken, userInfo } = useApp();
  const [activeMenu, setActiveMenu] = useState<MenuValue>('overview');
  const [greetMsg, setGreetMsg] = useState('');
  const [name, setName] = useState('');

  async function greet() {
    // setGreetMsg(await invoke('greet', { name }));
  }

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
          <BreadcrumbItem icon={<AppIcon />}>Overview</BreadcrumbItem>
          <BreadcrumbItem icon={<FolderIcon />}>Files</BreadcrumbItem>
          <BreadcrumbItem icon={<ViewListIcon />}>Commits</BreadcrumbItem>
          <BreadcrumbItem icon={<SettingIcon />}>Settings</BreadcrumbItem>
        </HeadMenu>
      </div>
      <div className="app-content">
        <main className="container">
          <h1>Welcome to Tauri + React</h1>

          <div className="row">
            <a href="https://vite.dev" target="_blank">
              <img src="/vite.svg" className="logo vite" alt="Vite logo" />
            </a>
            <a href="https://tauri.app" target="_blank">
              <img src="/tauri.svg" className="logo tauri" alt="Tauri logo" />
            </a>
            <a href="https://react.dev" target="_blank">
              <img src={reactLogo} className="logo react" alt="React logo" />
            </a>
          </div>
          <p>Click on the Tauri, Vite, and React logos to learn more.</p>

          <form
            className="row"
            onSubmit={(e) => {
              e.preventDefault();
              void greet();
            }}
          >
            <input id="greet-input" onChange={(e) => setName(e.currentTarget.value)} placeholder="Enter a name..." />
            <button type="submit">Greet</button>
          </form>
          <p>{greetMsg}</p>
        </main>
      </div>
    </div>
  );
}

export default App;
