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
 * @Source api.PullReview
 */

import { ApiUserInfo } from './api.userinfo';
export interface ApiPullReview {
  /**
   * Review的作者信息。
   */
  author?: ApiUserInfo;
  /**
   * Review的详细内容。
   */
  body?: string;
  /**
   * Review的创建时间。
   */
  created_at?: string;
  /**
   * Review的唯一标识符。
   */
  id?: string;
  /**
   * Review的状态。枚举值：`approved`、`changes_requested`、`commented`、`dismissed`、`pending`等。
   */
  state?: string;
  /**
   * Review的最后更新时间。
   */
  updated_at?: string;
}
