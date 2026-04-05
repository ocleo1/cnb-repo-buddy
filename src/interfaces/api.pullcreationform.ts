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
 * @Source api.PullCreationForm
 */

export interface ApiPullCreationForm {
  /**
   * 目标分支名称。
   */
  base?: string;
  /**
   * 合并请求内容。
   */
  body?: string;
  /**
   * 源分支名称。
   */
  head?: string;
  /**
   * 源分支所在的仓库标识。示例值：`owner/repo`
   */
  head_repo?: string;
  /**
   * 合并请求标题。
   */
  title?: string;
}
