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
 * @Source api.MergePullRequest
 */

export interface ApiMergePullRequest {
  /**
   * 合并提交的详细描述信息。
   */
  commit_message?: string;
  /**
   * 合并提交的标题。
   */
  commit_title?: string;
  /**
   * 合并提交方式。可选值：`merge`,`squash`,`rebase`
   */
  merge_style?: string;
}
