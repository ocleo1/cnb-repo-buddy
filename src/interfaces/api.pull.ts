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
 * @Source api.Pull
 */

import { ApiUserInfo } from './api.userinfo';
import { ApiPullRef } from './api.pullref';
import { ApiLabel } from './api.label';
import { ApiPullReviewer } from './api.pullreviewer';
export interface ApiPull {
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
   * 源分支信息。
   */
  head?: ApiPullRef;
  /**
   * 是否为WIP状态，WIP状态表示合并请求是否是草稿阶段。
   */
  is_wip?: boolean;
  /**
   * 关联的标签列表。
   */
  labels?: ApiLabel[];
  /**
   * 可合并状态。枚举值：`checking`,`mergeable`,`merging`,`merged`,`conflict`,`no-merge-base`
   */
  mergeable_state?: string;
  /**
   * 合并者信息。
   */
  merged_by?: ApiUserInfo;
  /**
   * 合并请求唯一标识符编号。
   */
  number?: string;
  /**
   * 评审人列表，包含评审状态信息。
   */
  reviewers?: ApiPullReviewer[];
  /**
   * 合并请求状态。枚举值：`open`,`closed`,`merged`
   */
  state?: string;
  /**
   * 合并请求标题。
   */
  title?: string;
}
