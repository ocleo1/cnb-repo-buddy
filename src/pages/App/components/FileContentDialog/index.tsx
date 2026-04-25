import './index.less';

import 'cherry-markdown/dist/cherry-markdown.css';

import { useState, useEffect, useRef } from 'react';
import { Dialog, Loading } from 'tdesign-react';
import { invoke } from '@tauri-apps/api/core';
import Cherry from 'cherry-markdown';

import { getLanguageFromPath, isMarkdown } from '@/helpers/fileLanguage';
import { useTranslation } from 'react-i18next';

interface FileContent {
  content: string;
  size: number;
  is_binary: boolean;
  too_large: boolean;
}

interface FileContentDialogProps {
  open: boolean;
  filePath: string | null;
  repoPath: string;
  onClose: () => void;
}

function buildMarkdown(filePath: string, content: string): string {
  if (isMarkdown(filePath)) {
    return content;
  }
  const lang = getLanguageFromPath(filePath);
  // Wrap in a fenced code block so non-markdown content isn't mis-parsed
  // (e.g. leading `#` or `-` being rendered as headings/lists).
  return `\`\`\`${lang ?? ''}\n${content}\n\`\`\``;
}

function FileContentDialog({ open, filePath, repoPath, onClose }: FileContentDialogProps) {
  const { t } = useTranslation();
  const [fileData, setFileData] = useState<FileContent | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const cherryRef = useRef<Cherry | null>(null);

  // Fetch file content from local disk
  useEffect(() => {
    if (!open || !filePath || !repoPath) return;

    setLoading(true);
    setError(null);
    setFileData(null);

    invoke<FileContent>('read_file_content', { repoPath, filePath })
      .then((data) => {
        setFileData(data);
      })
      .catch((err) => {
        setError(String(err));
      })
      .finally(() => {
        setLoading(false);
      });
  }, [open, filePath, repoPath]);

  // Mount / update Cherry preview
  useEffect(() => {
    if (!open || !fileData || !filePath) return;
    if (fileData.is_binary || fileData.too_large) return;
    if (!containerRef.current) return;

    cherryRef.current?.destroy();

    const markdown = buildMarkdown(filePath, fileData.content);
    cherryRef.current = new Cherry({
      el: containerRef.current,
      value: markdown,
      editor: { defaultModel: 'previewOnly' },
      // Cherry's constructor asserts these fields are Arrays at runtime via
      // XZ(t, Array) even though the TS types allow `false` — passing `false`
      // throws "parameter given must be Array". Use empty arrays instead.
      toolbars: {
        toolbar: [],
        toolbarRight: [],
        sidebar: [],
        bubble: [],
        float: [],
        hiddenToolbar: []
      },
      previewer: {
        enablePreviewerBubble: false
      }
    });

    return () => {
      cherryRef.current?.destroy();
      cherryRef.current = null;
    };
  }, [open, fileData, filePath]);

  const renderBody = () => {
    if (loading) {
      return (
        <div className="file-content-status">
          <Loading size="small" />
        </div>
      );
    }
    if (error) {
      return <div className="file-content-status file-content-error">{error}</div>;
    }
    if (!fileData) {
      return null;
    }
    if (fileData.too_large) {
      return <div className="file-content-status">{t('fileContent.tooLarge', { size: fileData.size })}</div>;
    }
    if (fileData.is_binary) {
      return <div className="file-content-status">{t('fileContent.binary')}</div>;
    }
    return <div ref={containerRef} className="file-content-cherry" />;
  };

  return (
    <Dialog visible={open} header={filePath ?? ''} footer={false} width="80%" destroyOnClose onClose={onClose}>
      <div className="file-content-dialog-body">{renderBody()}</div>
    </Dialog>
  );
}

export default FileContentDialog;
