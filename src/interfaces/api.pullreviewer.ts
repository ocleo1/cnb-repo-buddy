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
 * @Source api.PullReviewer
 */

import { ApiUserInfo } from './api.userinfo';
export interface ApiPullReviewer {
  /**
   * 评审状态。枚举值：`pending`,`commented`,`approved`,`changes_requested`,`dismissed`。
   */
  review_state?: string;
  /**
   * 评审人信息。
   */
  user?: ApiUserInfo;
}
