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
 * @Source api.PullRequest
 */

import { ApiUserInfo } from './api.userinfo';
import { ApiPullRef } from './api.pullref';
import { ApiLabel } from './api.label';
import { ApiRepo } from './api.repo';
export interface ApiPullRequest {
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
  base?: ApiPullRef;
  /**
   * 阻塞原因。枚举值：`no_merge_base`,`internal_error`,`code_conflict`,`status_check`,`waiting_review`
   */
  blocked_on?: string;
  /**
   * 合并请求内容。
   */
  body?: string;
  /**
   * 评论数量。
   */
  comment_count?: number;
  /**
   * 创建时间。
   */
  created_at?: string;
  /**
   * 源分支信息。
   */
  head?: ApiPullRef;
  /**
   * 是否为WIP状态，WIP状态表示合并请求是否是草稿阶段。
   */
  is_wip?: boolean;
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
   * Pulls唯一标识编号。
   */
  number?: string;
  /**
   * 仓库信息。
   */
  repo?: ApiRepo;
  /**
   * 评审数量。
   */
  review_count?: number;
  /**
   * 合并请求状态。枚举值：`open`,`closed`,`merged`
   */
  state?: string;
  /**
   * 合并请求标题。
   */
  title?: string;
  /**
   * 更新时间。
   */
  updated_at?: string;
}
