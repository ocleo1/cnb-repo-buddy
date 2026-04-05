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
 * @Source api.CodeIssueRecord
 */

export interface ApiCodeIssueRecord {
  /**
   * 责任人邮箱（git 原始信息）
   */
  author_email?: string;
  /**
   * 责任人姓名（git 原始信息）
   */
  author_name?: string;
  /**
   * 问题创建时间
   */
  created_at?: string;
  /**
   * 规则展示名称
   */
  display_name?: string;
  /**
   * 包含问题的文件路径
   */
  file_path?: string;
  /**
   * 问题ID
   */
  id?: string;
  /**
   * 行号
   */
  line_no?: number;
  /**
   * 引入问题的 commit
   */
  occur_version?: string;
  /**
   * 仓库ID
   */
  repo_id?: string;
  /**
   * 问题所在的 commit
   */
  revision?: string;
  /**
   * 严重级别
   */
  risk_level?: string;
  /**
   * 问题规则
   */
  rule?: string;
  /**
   * 规则名称
   */
  rule_title?: string;
  /**
   * 扫描工具
   */
  tool?: string;
}
