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
 * @Source api.PullRequestInfo
 */

import { ApiUserInfo } from './api.userinfo';
import { ApiPullRefInfo } from './api.pullrefinfo';
import { ApiLabel } from './api.label';
import { ApiRepoInfo } from './api.repoinfo';
export interface ApiPullRequestInfo {
  /**
   * 处理人列表。
   */
  assignees?: ApiUserInfo[];
  /**
   * 作者信息。
   */
  author?: ApiUserInfo;
  /**
   * 目标分支信息。
   */
  base?: ApiPullRefInfo;
  /**
   * 阻塞原因。枚举值：`no_merge_base`,`internal_error`,`code_conflict`,`status_check`,`waiting_review`
   */
  blocked_on?: string;
  /**
   * 创建时间。
   */
  created_at?: string;
  /**
   * 源分支信息。
   */
  head?: ApiPullRefInfo;
  /**
   * 标签列表。
   */
  labels?: ApiLabel[];
  /**
   * 最后更新时间。
   */
  last_acted_at?: string;
  /**
   * 可合并状态。枚举值：`checking`,`mergeable`,`merging`,`merged`,`conflict`,`no-merge-base`
   */
  mergeable_state?: string;
  /**
   * 合并者信息。
   */
  merged_by?: ApiUserInfo;
  /**
   * Pull唯一标识编号。
   */
  number?: string;
  /**
   * 仓库信息。
   */
  repo?: ApiRepoInfo;
  /**
   * 评审者列表。
   */
  reviewers?: ApiUserInfo[];
  /**
   * Pull状态。枚举值：`open`,`closed`,`merged`
   */
  state?: string;
  /**
   * 标题。
   */
  title?: string;
  /**
   * 更新时间。
   */
  updated_at?: string;
}
