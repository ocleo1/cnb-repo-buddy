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
 * @Source api.TagObjectVerification
 */

export interface ApiTagObjectVerification {
  /**
   * 签名的载荷数据。
   */
  payload?: string;
  /**
   * 验证结果的原因描述。
   */
  reason?: string;
  /**
   * GPG签名内容。
   */
  signature?: string;
  /**
   * 签名验证是否通过。
   */
  verified?: boolean;
  /**
   * 验证时间戳。
   */
  verified_at?: string;
}
