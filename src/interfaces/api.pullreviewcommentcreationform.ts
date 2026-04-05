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
 * @Source api.PullReviewCommentCreationForm
 */

export interface ApiPullReviewCommentCreationForm {
  /**
   * 评论内容。
   */
  body?: string;
  /**
   * 结束行号，subject_type=line时必填。
   */
  end_line?: number;
  /**
   * 评论结束位置的代码版本侧，subject_type=line时必填。可选值：`left`,`right`
   */
  end_side?: string;
  /**
   * 文件路径。示例值：`src/main.go`
   */
  path?: string;
  /**
   * 起始行号，subject_type=line时必填。
   */
  start_line?: number;
  /**
   * 评论起始位置的代码版本侧，subject_type=line时必填。可选值：`left`,`right`
   */
  start_side?: string;
  /**
   * 评论对象类型，当subject_type为file时无需指定行号和侧别字段。可选值：`line`,`file`
   */
  subject_type?: string;
}
