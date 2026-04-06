import './index.less';

import { useState, useEffect, useCallback } from 'react';
import { Progress, MessagePlugin, Tag } from 'tdesign-react';
import { invoke } from '@tauri-apps/api/core';
import { listen } from '@tauri-apps/api/event';
import { Store } from '@tauri-apps/plugin-store';

import FileTree from '../components/FileTree';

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
  const [clonePercent, setClonePercent] = useState(0);
  const [clonePhase, setClonePhase] = useState('');
  const [cloneStatus, setCloneStatus] = useState<'idle' | 'cloning' | 'success' | 'error'>('idle');
  const [clonePath, setClonePath] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [selectedFile, setSelectedFile] = useState<string | null>(null);

  const startClone = useCallback(async (repoPath: string) => {
    setCloneStatus('cloning');
    setClonePercent(0);
    setClonePhase('Initializing...');
    setErrorMsg('');

    try {
      const store = await Store.load('store.json');
      const token = await store.get<string>('cnbToken');
      if (!token) {
        setCloneStatus('error');
        setErrorMsg('No CNB token found');
        return;
      }

      const result = await invoke<CloneResult>('git_clone', {
        repoPath,
        token
      });

      if (result.success) {
        setCloneStatus('success');
        setClonePath(result.path);
        setClonePercent(100);
        setClonePhase('Complete');
        void MessagePlugin.success(result.message);
      }
    } catch (err) {
      setCloneStatus('error');
      setErrorMsg(String(err));
      void MessagePlugin.error(`Clone failed: ${String(err)}`);
    }
  }, []);

  useEffect(() => {
    const unlisten = listen<CloneProgress>('clone-progress', (event) => {
      const { phase, percent } = event.payload;
      setClonePercent(percent);
      setClonePhase(phase);
    });

    return () => {
      void unlisten.then((fn) => fn());
    };
  }, []);

  useEffect(() => {
    if (!selectedRepo?.path) return;
    void startClone(selectedRepo.path);
  }, [selectedRepo?.path, startClone]);

  const progressStatus = cloneStatus === 'error' ? 'error' : cloneStatus === 'success' ? 'success' : 'active';

  const handleFileSelect = (filePath: string) => {
    setSelectedFile(filePath);
    void MessagePlugin.info(`Selected file: ${filePath}`);
  };

  return (
    <div className="app-content">
      <div className="app-content-sidebar">
        <FileTree repoPath={selectedRepo?.path || null} onFileSelect={handleFileSelect} />
      </div>
      <div className="app-content-main">
        <div className="clone-section">
          <h3>Repository Clone</h3>
          {selectedRepo?.path && (
            <p className="repo-path">
              <Tag theme="primary" variant="light">
                {selectedRepo.path}
              </Tag>
            </p>
          )}

          {cloneStatus !== 'idle' && (
            <div className="clone-progress">
              <Progress
                percentage={clonePercent}
                status={progressStatus}
                label={cloneStatus === 'error' ? errorMsg : clonePhase || `${clonePercent}%`}
              />
              {cloneStatus === 'success' && clonePath && <p className="clone-path">Cloned to: {clonePath}</p>}
            </div>
          )}

          {cloneStatus === 'idle' && !selectedRepo && <p className="no-repo">No repository selected</p>}

          {selectedFile && (
            <div className="selected-file-info">
              <h4>Selected File</h4>
              <p>{selectedFile}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default AppContent;
