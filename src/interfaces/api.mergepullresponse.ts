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
 * @Source api.MergePullResponse
 */

export interface ApiMergePullResponse {
  /**
   * 是否成功合并。
   */
  merged?: boolean;
  /**
   * 合并操作的响应消息。
   */
  message?: string;
  /**
   * 合并提交的哈希值。
   */
  sha?: string;
}
