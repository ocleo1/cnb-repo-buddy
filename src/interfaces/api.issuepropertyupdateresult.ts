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
 * @Source api.IssuePropertyUpdateResult
 */

export interface ApiIssuePropertyUpdateResult {
  /**
   * 更新失败的属性数量
   */
  failed_count?: number;
  /**
   * 更新失败的属性key列表，仅当存在失败时返回
   */
  failed_keys?: string[];
  /**
   * 更新成功的属性数量
   */
  success_count?: number;
}
