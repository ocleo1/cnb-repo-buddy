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
 * @Source api.BranchProtection
 */

export interface ApiBranchProtection {
  /**
   * 是否允许所有人创建保护分支。
   */
  allow_creation?: boolean;
  /**
   * 是否允许所有人删除保护分支。
   */
  allow_deletions?: boolean;
  /**
   * 是否允许所有人强制推送。
   */
  allow_force_pushes?: boolean;
  /**
   * 是否仅允许仓库管理员及负责人创建保护分支。
   */
  allow_master_creation?: boolean;
  /**
   * 是否仅允许仓库管理员及负责人删除保护分支。
   */
  allow_master_deletions?: boolean;
  /**
   * 是否仅允许仓库管理员及负责人强制推送。
   */
  allow_master_force_pushes?: boolean;
  /**
   * 是否允许仓库管理员及负责人手动合并到目标分支。
   */
  allow_master_manual_merge?: boolean;
  /**
   * 是否仅允许仓库管理员及负责人推送代码到保护分支中。
   */
  allow_master_pushes?: boolean;
  /**
   * 是否允许所有人推送代码到保护分支中。
   */
  allow_pushes?: boolean;
  /**
   * 保护分支规则唯一标识符。
   */
  id?: string;
  /**
   * 需要的代码评审者数量。格式：`评审者数量 ∈ [1,5]`
   */
  required_approved_review_count?: number;
  /**
   * 需要的评审通过率。格式：`通过率 ∈ [1, 100]`
   */
  required_approved_review_ratio?: number;
  /**
   * 是否仅允许线性提交。
   */
  required_linear_history?: boolean;
  /**
   * 是否需至少一个仓库管理员批准。
   */
  required_master_approve?: boolean;
  /**
   * 是否仅允许自动合并。
   */
  required_must_auto_merge?: boolean;
  /**
   * 是否必须通过合并请求推送代码到此规则匹配分支中。
   */
  required_must_push_via_pull_request?: boolean;
  /**
   * 保护分支的合并请求是否需要代码评审。
   */
  required_pull_request_reviews?: boolean;
  /**
   * 是否需要通过状态检查。
   */
  required_status_checks?: boolean;
  /**
   * 保护分支规则名称，支持通配符。
   */
  rule?: string;
}
