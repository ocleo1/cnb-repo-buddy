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
 * @Source api.PostIssueForm
 */

export interface ApiPostIssueForm {
  /**
   * Issue处理人列表，最大限制为8。示例：`["处理人1","处理人2"]`
   */
  assignees?: string[];
  /**
   * Issue内容。
   */
  body?: string;
  /**
   * Issue结束日期。示例：`2026-12-30`
   */
  end_date?: string;
  /**
   * 是否可见。
   */
  invisible?: boolean;
  /**
   * Issue标签列表，最大限制为10。示例：`["标签1","标签2"]`
   */
  labels?: string[];
  /**
   * Issue优先级。可选值：`-2P`,`-1P`,`P0`,`P1`,`P2`,`P3`
   */
  priority?: string;
  /**
   * Issue开始日期。示例：`2026-01-01`
   */
  start_date?: string;
  /**
   * Issue标题。
   */
  title?: string;
}
