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
 * @Source openapi.CreateBranchForm
 */

export interface OpenapiCreateBranchForm {
  /**
   * 新分支的名称。
   */
  name?: string;
  /**
   * 新分支的起始点。格式：`分支名称`,`提交哈希`,`标签名称`
   */
  start_point?: string;
}
