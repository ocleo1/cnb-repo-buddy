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
 * @Source api.BranchDetail
 */

import { ApiCommit } from './api.commit';
export interface ApiBranchDetail {
  /**
   * 分支指向的最新提交信息。
   */
  commit?: ApiCommit;
  /**
   * 分支是否被锁定。
   */
  locked?: boolean;
  /**
   * 分支名称。
   */
  name?: string;
  /**
   * 分支是否是保护分支。
   */
  protected?: boolean;
}
