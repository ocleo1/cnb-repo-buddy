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
 * @Source api.PatchIssueForm
 */

export interface ApiPatchIssueForm {
  /**
   * Issue内容。
   */
  body?: string;
  /**
   * Issue结束日期。示例：`2026-12-30`
   */
  end_date?: string;
  /**
   * Issue优先级。可选值：`-2P`,`-1P`,`P0`,`P1`,`P2`,`P3`
   */
  priority?: string;
  /**
   * Issue开始日期。示例：`2026-01-01`
   */
  start_date?: string;
  /**
   * Issue状态。可选值：`open`,`closed`
   */
  state?: string;
  /**
   * ISSUE状态变更原因。可选值：`completed`,`not_planned`,`reopened`
   */
  state_reason?: string;
  /**
   * Issue标题。
   */
  title?: string;
}
