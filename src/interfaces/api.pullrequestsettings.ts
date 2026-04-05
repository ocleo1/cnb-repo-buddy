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
 * @Source api.PullRequestSettings
 */

export interface ApiPullRequestSettings {
  /**
   * 是否允许直接提交合并。
   */
  allow_merge_commit_merge?: boolean;
  /**
   * 是否允许变基合并。
   */
  allow_rebase_merge?: boolean;
  /**
   * 是否允许压缩合并。
   */
  allow_squash_merge?: boolean;
  /**
   * 是否允许自动添加仓库管理员为评审者。
   */
  master_auto_as_reviewer?: boolean;
  /**
   * 直接提交合并操作时默认生成的提交信息内容。可选值：`default`,`pull_request_title`,`pull_request_title_with_body`
   */
  merge_commit_message_style?: string;
  /**
   * 压缩合并操作时默认生成的提交信息内容。可选值：`default`,`pull_request_title`,`pull_request_title_with_body`
   */
  squash_commit_message_style?: string;
}
