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
 * @Source api.IssueActivity
 */

import { ApiUserInfo } from './api.userinfo';
export interface ApiIssueActivity {
  /**
   * 动态发起人。
   */
  actor?: ApiUserInfo;
  /**
   * 动态发起人的仓库访问角色。
   */
  actor_access_role?: string;
  /**
   * 创建时间。
   */
  created_at?: string;
  /**
   * 动态唯一标识。
   */
  id?: string;
  /**
   * 动态详细内容。
   */
  payload?: unknown;
  /**
   * 提交时间。
   */
  submitted_at?: string;
  /**
   * 动态类型。
   */
  type?: string;
}
