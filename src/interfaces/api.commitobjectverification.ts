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
 * @Source api.CommitObjectVerification
 */

export interface ApiCommitObjectVerification {
  /**
   * 验证负载数据。
   */
  payload?: string;
  /**
   * 验证结果的原因。
   */
  reason?: string;
  /**
   * 签名信息。
   */
  signature?: string;
  /**
   * 提交是否已验证。
   */
  verified?: boolean;
  /**
   * 验证时间。
   */
  verified_at?: string;
}
