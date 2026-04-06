import './index.less';

import { useState, useEffect } from 'react';
import { Tree, MessagePlugin } from 'tdesign-react';
import { FolderIcon, FileIcon } from 'tdesign-icons-react';
import { invoke } from '@tauri-apps/api/core';

import type { TreeNodeModel } from 'tdesign-react';

interface FileNode {
  label: string;
  value: string;
  children?: FileNode[];
  is_file?: boolean;
}

interface FileTreeProps {
  repoPath: string | null;
  onFileSelect?: (filePath: string) => void;
}

function FileTree({ repoPath, onFileSelect }: FileTreeProps) {
  const [treeData, setTreeData] = useState<FileNode[]>([]);
  const [loading, setLoading] = useState(false);
  const [expanded, setExpanded] = useState<string[]>([]);

  useEffect(() => {
    if (!repoPath) {
      setTreeData([]);
      return;
    }

    setLoading(true);
    invoke<FileNode[]>('get_file_structure', { repoPath })
      .then((data) => {
        setTreeData(data);
        // Auto expand first level
        const firstLevelKeys = data.map((node) => node.value);
        setExpanded(firstLevelKeys);
      })
      .catch((error) => {
        void MessagePlugin.error(`Failed to load file structure: ${String(error)}`);
        setTreeData([]);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [repoPath]);

  const handleClick = (context: { node: TreeNodeModel<FileNode> }) => {
    const { node } = context;
    if (node.data?.is_file && onFileSelect) {
      onFileSelect(node.data.value);
    }
  };

  const renderIcon = (node: TreeNodeModel<FileNode>) => {
    if (node.data?.is_file) {
      return <FileIcon />;
    }
    return <FolderIcon />;
  };

  if (!repoPath) {
    return (
      <div className="file-tree-container">
        <div className="file-tree-empty">No repository selected</div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="file-tree-container">
        <div className="file-tree-loading">Loading file structure...</div>
      </div>
    );
  }

  return (
    <div className="file-tree-container">
      <div className="file-tree-header">
        <h4>Files</h4>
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
