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
 * @Source api.Tag
 */

import { ApiCommit } from './api.commit';
import { ApiTagObjectVerification } from './api.tagobjectverification';
export interface ApiTag {
  /**
   * 标签指向的commit对象详细信息。
   */
  commit?: ApiCommit;
  /**
   * 标签名称。
   */
  name?: string;
  /**
   * 标签目标对象哈希值。
   */
  target?: string;
  /**
   * 目标对象类型。
   */
  target_type?: string;
  /**
   * 标签的GPG签名验证信息。
   */
  verification?: ApiTagObjectVerification;
}
