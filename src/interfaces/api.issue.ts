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
 * @Source api.Issue
 */

import { ApiUserInfo } from './api.userinfo';
import { ApiLabel } from './api.label';
export interface ApiIssue {
  /**
   * Issue处理人列表，最多支持8个处理人。
   */
  assignees?: ApiUserInfo[];
  /**
   * Issue创建者信息。
   */
  author?: ApiUserInfo;
  /**
   * Issue评论数量。
   */
  comment_count?: number;
  /**
   * Issue创建时间。
   */
  created_at?: string;
  /**
   * Issue结束日期。
   */
  ended_at?: string;
  /**
   * Issue是否可见。
   */
  invisible?: boolean;
  /**
   * Issue标签列表，最多支持10个标签。
   */
  labels?: ApiLabel[];
  /**
   * Issue最后活动时间。
   */
  last_acted_at?: string;
  /**
   * Issue的唯一标识编号。
   */
  number?: string;
  /**
   * Issue优先级。枚举值：`-2P`,`-1P`,`P0`,`P1`,`P2`,`P3`
   */
  priority?: string;
  /**
   * Issue开始日期。
   */
  started_at?: string;
  /**
   * Issue状态。枚举值：`open`,`closed`
   */
  state?: string;
  /**
   * 状态变更原因。枚举值：`open`,`completed`,`not_planned`,`reopened`
   */
  state_reason?: string;
  /**
   * Issue标题，长度限制2-255字符。
   */
  title?: string;
  /**
   * Issue最后更新时间。
   */
  updated_at?: string;
}
