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
 * @Source api.PatchPullRequest
 */

export interface ApiPatchPullRequest {
  /**
   * 合并请求的更新内容。
   */
  body?: string;
  /**
   * 合并请求的更新状态。可选值：`open`,`closed`
   */
  state?: string;
  /**
   * 合并请求的更新标题。
   */
  title?: string;
}
