import './index.less';

import { useState, useEffect, useCallback, useRef, lazy, Suspense } from 'react';
import { Progress, MessagePlugin, Tag, Loading, Skeleton } from 'tdesign-react';
import { invoke } from '@tauri-apps/api/core';
import { listen } from '@tauri-apps/api/event';
import { Store } from '@tauri-apps/plugin-store';

import FileTree from '../components/FileTree';
import BuildStatus from '../components/BuildStatus';
import { useApp } from '@/contexts/AppContext';
import { useTranslation } from 'react-i18next';

import type { DtoRepos4User } from '@/interfaces/dto.repos4user';

// Lazy-loaded: AiChat pulls in tdesign-web-components + cherry-markdown
// (~10MB gzipped) via its chat UI. Loading it lazily keeps the main bundle
// small; the chunk is fetched in parallel with the clone progress UI so
// it's ready by the time the user actually wants to chat.
const AiChat = lazy(() => import('../components/AiChat'));

// Lazy-loaded: pulls in cherry-markdown (~10MB gzipped) only when the user
// actually opens a file preview, keeping the main bundle small.
const FileContentDialog = lazy(() => import('../components/FileContentDialog'));

// Chat-shaped skeleton fallback for the AiChat Suspense boundary. Mimics
// the rough layout of the real chat panel (alternating avatar+text rows
// for messages, plus an input area at the bottom) so the fallback→real
// swap doesn't feel like a "loading screen → content" transition.
function ChatSkeletonFallback() {
  return (
    <div className="chat-skeleton-fallback">
      <div className="chat-skeleton-fallback__list">
        <Skeleton
          animation="gradient"
          rowCol={[
            [
              { type: 'circle', size: '32px' },
              { type: 'text', width: '60%', height: '16px', marginLeft: '12px' }
            ],
            [{ type: 'text', width: '80%', height: '14px', marginLeft: '44px' }],
            [{ type: 'text', width: '70%', height: '14px', marginLeft: '44px' }]
          ]}
        />
      </div>
      <div className="chat-skeleton-fallback__sender">
        <Skeleton animation="gradient" rowCol={[{ width: '100%', height: '40px' }]} />
      </div>
    </div>
  );
}

// Overlay fallback for the file-preview Suspense boundary. Rendered as a
// fixed-position layer (not a TDesign Dialog) so that when the real dialog
// mounts there's no double-dialog swap flash — the overlay just unmounts
// while the real Dialog's backdrop takes over.
function FilePreviewOverlayFallback() {
  const { t } = useTranslation();
  return (
    <div className="file-preview-overlay">
      <div className="file-preview-overlay__panel">
        <Loading size="small" text={t('fileContent.loadingPreview')} />
      </div>
    </div>
  );
}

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
  const { t } = useTranslation();
  const [clonePercent, setClonePercent] = useState(0);
  const [cloneError, setCloneError] = useState('');
  const cloningRef = useRef(false);
  const [selectedFile, setSelectedFile] = useState<string | null>(null);
  const [fileDialogOpen, setFileDialogOpen] = useState(false);
  // Tracks whether the preview dialog has been opened at least once. Used to
  // keep the lazy chunk mounted after first load so re-opens are instant.
  const [fileDialogEverOpened, setFileDialogEverOpened] = useState(false);

  const startClone = useCallback(async (repoPath: string) => {
    if (cloningRef.current) return;
    cloningRef.current = true;
    setClonePercent(1);
    setCloneError('');

    try {
      const store = await Store.load('store.json');
      const token = await store.get<string>('cnbToken');
      if (!token) {
        setClonePercent(-1);
        setCloneError(t('clone.errorNoToken'));
        return;
      }

      const result = await invoke<CloneResult>('git_clone', {
        repoPath,
        token
      });

      if (result.success) {
        setClonePercent(100);
      }
    } catch (err) {
      setClonePercent(-1);
      const msg = String(err);
      setCloneError(msg);
      void MessagePlugin.error(t('clone.errorFailed', { msg }));
    } finally {
      cloningRef.current = false;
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
    setFileDialogOpen(true);
    setFileDialogEverOpened(true);
  };

  const cloneDone = clonePercent === 100;

  return (
    <div className="app-content">
      <div className="app-content-sidebar">
        {cloneDone ? (
          <FileTree repoPath={selectedRepo?.path || null} clonePercent={clonePercent} onFileSelect={handleFileSelect} />
        ) : (
          <div className="clone-section">
            <h3>{t('clone.title')}</h3>
            {selectedRepo?.path && (
              <span className="repo-path">
                <Tag theme="primary" variant="light">
                  {selectedRepo.path}
                </Tag>
              </span>
            )}

            {clonePercent === -1 && <p className="clone-error">{cloneError}</p>}

            {clonePercent > 0 && clonePercent < 100 && (
              <div className="clone-progress">
                <Progress percentage={clonePercent} status={progressStatus} label={`${clonePercent}%`} />
              </div>
            )}

            {clonePercent === 0 && !selectedRepo && <p className="no-repo">{t('clone.noRepoSelected')}</p>}
          </div>
        )}
      </div>
      <div className="app-content-chat">
        <Suspense fallback={<ChatSkeletonFallback />}>
          <AiChat repoPath={selectedRepo?.path ?? null} token={cnbToken} />
        </Suspense>
      </div>
      <div className="app-content-build">
        <BuildStatus repoPath={selectedRepo?.path ?? null} />
      </div>
      {fileDialogEverOpened && (
        <Suspense fallback={<FilePreviewOverlayFallback />}>
          <FileContentDialog
            open={fileDialogOpen}
            filePath={selectedFile}
            repoPath={selectedRepo?.path ?? ''}
            onClose={() => setFileDialogOpen(false)}
          />
        </Suspense>
      )}
    </div>
  );
}

export default AppContent;
