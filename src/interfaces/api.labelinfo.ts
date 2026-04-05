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
 * @Source api.LabelInfo
 */

import { ApiUserInfo } from './api.userinfo';
export interface ApiLabelInfo {
  /**
   * 贴标者信息。
   */
  applied_by?: ApiUserInfo;
  /**
   * 标签颜色。
   */
  color?: string;
  /**
   * 标签创建者信息。
   */
  creator?: ApiUserInfo;
  /**
   * 标签描述。
   */
  description?: string;
  /**
   * 标签ID。
   */
  id?: string;
  /**
   * 标签名称。
   */
  name?: string;
}
