// @ts-nocheck
/* tslint:disable */

/*
 * -------------------------------------------------------------------------
 * ## THIS FILE WAS GENERATED VIA CNB-API-GENERATE                        ##
 * ##                                                                     ##
 * ## AUTHOR: bapelin                                                     ##
 * ## SOURCE: https://cnb.woa.com/cnb/frontend-science/cnb-api-generate   ##
 * -------------------------------------------------------------------------
 * @Version 1.0.2
 * @Source dto.WorkspaceInfo
 */

export interface DtoWorkspaceInfo {
  /**
   * 分支名，例如：main
   */
  branch?: string;
  /**
   * 备份的 commit 数
   */
  commit_count?: number;
  /**
   * 开发环境创建时间，例如：2024-12-02T03:20:22.000Z
   */
  create_time?: string;
  /**
   * 开发环境持续时间，单位：ms（非实时更新）
   */
  duration?: number;
  /**
   * 备份的文件数
   */
  file_count?: number;
  /**
   * 备份的文件列表，仅前五个备份文件相对路径
   */
  file_list?: string;
  /**
   * 环境销毁时远程最新的 commit short hash
   */
  latest_sha?: string;
  /**
   * 创建环境的子流水线 id
   */
  pipeline_id?: string;
  /**
   * 备份的 stash 数
   */
  remote_stash_count?: number;
  /**
   * 仓库地址
   */
  repo_url?: string;
  /**
   * 恢复备份代码的流水线 id，如果有值表示备份代码已被恢复（重建环境时会恢复备份代码）
   */
  restore_id?: string;
  /**
   * 仓库路径，例如：groupname/reponame
   */
  slug?: string;
  /**
   * 创建开发环境的流水线 sn
   */
  sn?: string;
  /**
   * 开发环境是否支持 ssh 链接
   */
  ssh?: boolean;
  /**
   * 工作区状态，running: 开发环境已启动，closed：开发环境已关闭
   */
  status?: string;
  /**
   * 开发环境默认工作区路径
   */
  workspace?: string;
}
