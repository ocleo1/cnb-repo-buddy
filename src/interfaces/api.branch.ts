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
 * @Source api.Branch
 */

export interface ApiBranch {
  /**
   * 分支指向的最新提交信息。
   */
  commit?: {
    /**
     * 最新提交的哈希值。
     */
    sha?: string;
  };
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
