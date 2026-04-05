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
 * @Source api.PullRef
 */

import { ApiRepo } from './api.repo';
export interface ApiPullRef {
  /**
   * 分支引用名称。示例值：`refs/heads/main`
   */
  ref?: string;
  /**
   * 关联的仓库信息。
   */
  repo?: ApiRepo;
  /**
   * 提交哈希值。
   */
  sha?: string;
}
