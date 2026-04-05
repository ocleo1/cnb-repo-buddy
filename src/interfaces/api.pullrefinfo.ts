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
 * @Source api.PullRefInfo
 */

import { ApiRepoInfo } from './api.repoinfo';
export interface ApiPullRefInfo {
  /**
   * 分支引用名称。
   */
  ref?: string;
  /**
   * 关联的仓库信息。
   */
  repo?: ApiRepoInfo;
  /**
   * 提交哈希值。
   */
  sha?: string;
}
