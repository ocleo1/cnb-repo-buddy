import './index.less';

import { useState, useEffect, useCallback } from 'react';
import { Progress, MessagePlugin, Tag } from 'tdesign-react';
import { invoke } from '@tauri-apps/api/core';
import { listen } from '@tauri-apps/api/event';
import { Store } from '@tauri-apps/plugin-store';

import FileTree from '../components/FileTree';
import AiChat from '../components/AiChat';
import { useApp } from '@/contexts/AppContext';

import type { DtoRepos4User } from '@/interfaces/dto.repos4user';

interface CloneProgress {
  phase: string;
  received_objects: number;
  total_objects: number;
  indexed_deltas: number;
  total_deltas: number;
  received_bytes: number;
  percent: number;
}

interface CloneResult {
  success: boolean;
  path: string;
  message: string;
}

interface AppContentProps {
  selectedRepo: DtoRepos4User | null;
}

function AppContent({ selectedRepo }: AppContentProps) {
  const { cnbToken } = useApp();
  const [clonePercent, setClonePercent] = useState(0);
  const [cloneError, setCloneError] = useState('');
  const [selectedFile, setSelectedFile] = useState<string | null>(null);

  const startClone = useCallback(async (repoPath: string) => {
    setClonePercent(1);
    setCloneError('');

    try {
      const store = await Store.load('store.json');
      const token = await store.get<string>('cnbToken');
      if (!token) {
        setClonePercent(-1);
        setCloneError('No CNB token found');
        return;
      }

      const result = await invoke<CloneResult>('git_clone', {
        repoPath,
        token
      });

      if (result.success) {
        setClonePercent(100);
        void MessagePlugin.success(result.message);
      }
    } catch (err) {
      setClonePercent(-1);
      setCloneError(String(err));
      void MessagePlugin.error(`Clone failed: ${String(err)}`);
    }
  }, []);

  useEffect(() => {
    const unlisten = listen<CloneProgress>('clone-progress', (event) => {
      setClonePercent(event.payload.percent);
    });

    return () => {
      void unlisten.then((fn) => fn());
    };
  }, []);

  useEffect(() => {
    if (!selectedRepo?.path) return;
    void startClone(selectedRepo.path);
  }, [selectedRepo?.path, startClone]);

  const progressStatus = clonePercent === 100 ? 'success' : 'active';

  const handleFileSelect = (filePath: string) => {
    setSelectedFile(filePath);
    void MessagePlugin.info(`Selected file: ${filePath}`);
  };

  return (
    <div className="app-content">
      <div className="app-content-sidebar">
        <FileTree repoPath={selectedRepo?.path || null} clonePercent={clonePercent} onFileSelect={handleFileSelect} />
      </div>
      <div className="app-content-main">
        <div className="app-content-top">
          <div className="clone-section">
            <h3>Repository Clone</h3>
            {selectedRepo?.path && (
              <span className="repo-path">
                <Tag theme="primary" variant="light">
                  {selectedRepo.path}
                </Tag>
              </span>
            )}

            {clonePercent === -1 && <p className="clone-error">{cloneError}</p>}

            {clonePercent > 0 && clonePercent <= 100 && (
              <div className="clone-progress">
                <Progress percentage={clonePercent} status={progressStatus} label={`${clonePercent}%`} />
              </div>
            )}

            {clonePercent === 0 && !selectedRepo && <p className="no-repo">No repository selected</p>}

            {selectedFile && (
              <div className="selected-file-info">
                <h4>Selected File</h4>
                <p>{selectedFile}</p>
              </div>
            )}
          </div>
        </div>
        <div className="app-content-chat">
          <AiChat repoPath={selectedRepo?.path ?? null} token={cnbToken} />
        </div>
      </div>
    </div>
  );
}

export default AppContent;
