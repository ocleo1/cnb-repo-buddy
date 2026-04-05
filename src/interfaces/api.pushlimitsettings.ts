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
 * @Source api.PushLimitSettings
 */

export interface ApiPushLimitSettings {
  /**
   * 允许单次推送最多允许更新分支和标签的个数数量。
   */
  allow_single_push_number?: number;
  /**
   * 是否开启单次更新分支和标签的个数限制。
   */
  check_single_push_number?: boolean;
  /**
   * 是否仅允许负责人和管理员推送或删除标签、创建或删除版本。
   */
  only_master_can_push_tag?: boolean;
  /**
   * 推送提交到仓库，对提交作者和提交人进行检查。可选值：`any`,`registered`,`pusher`
   */
  push_commit_must_be?: string;
}
