import './index.less';

import { useState, useEffect } from 'react';
import { Tree, Loading, MessagePlugin } from 'tdesign-react';
import { FolderIcon, FileIcon, ErrorCircleFilledIcon } from 'tdesign-icons-react';
import { invoke } from '@tauri-apps/api/core';
import { useTranslation } from 'react-i18next';

import type { TreeNodeModel } from 'tdesign-react';
import type { TreeOptionData } from 'tdesign-react/es/common';

interface FileNodeData extends TreeOptionData {
  is_file?: boolean;
}

interface FileTreeProps {
  repoPath: string | null;
  clonePercent: number;
  onFileSelect?: (filePath: string) => void;
}

function FileTree({ repoPath, clonePercent, onFileSelect }: FileTreeProps) {
  const { t } = useTranslation();
  const [treeData, setTreeData] = useState<FileNodeData[]>([]);
  const [loading, setLoading] = useState(false);
  const [expanded, setExpanded] = useState<string[]>([]);

  useEffect(() => {
    if (!repoPath || clonePercent !== 100) {
      setTreeData([]);
      return;
    }

    setLoading(true);
    invoke<FileNodeData[]>('get_file_structure', { repoPath })
      .then((data) => {
        setTreeData(data);
        // Auto expand first level
        const firstLevelKeys = data.map((node) => String(node.value));
        setExpanded(firstLevelKeys);
      })
      .catch((error) => {
        void MessagePlugin.error(t('fileTree.errorLoad', { error: String(error) }));
        setTreeData([]);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [repoPath, clonePercent]);

  const handleClick = (context: { node: TreeNodeModel<FileNodeData> }) => {
    const { node } = context;
    if (node.data?.is_file && onFileSelect) {
      onFileSelect(String(node.data.value));
    }
  };

  const renderIcon = (node: TreeNodeModel<FileNodeData>) => {
    if (node.data?.is_file) {
      return <FileIcon />;
    }
    return <FolderIcon />;
  };

  if (!repoPath || clonePercent === -1) {
    return (
      <div className="file-tree-container">
        <div className="file-tree-empty">
          <ErrorCircleFilledIcon size="24px" />
        </div>
      </div>
    );
  }

  if ((clonePercent > 0 && clonePercent < 100) || loading) {
    return (
      <div className="file-tree-container">
        <div className="file-tree-loading">
          <Loading size="small" />
        </div>
      </div>
    );
  }

  return (
    <div className="file-tree-container">
      <div className="file-tree-header">
        <h4>{t('fileTree.header')}</h4>
      </div>
      <Tree
        data={treeData}
        hover
        activable
        expandOnClickNode={false}
        expanded={expanded}
        onExpand={(value) => setExpanded(value as string[])}
        onClick={handleClick}
        icon={renderIcon}
        keys={{ label: 'label', value: 'value', children: 'children' }}
      />
    </div>
  );
}

export default FileTree;
