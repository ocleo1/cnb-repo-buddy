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
 * @Source git_woa_com_cnb_monorepo_git_internal_app_vcs_service_bff_api.CommitStatus
 */

export interface GitWoaComCnbMonorepoGitInternalAppVcsServiceBffApiCommitStatus {
  /**
   * 状态检查的上下文标识符。
   */
  context?: string;
  /**
   * 创建时间。
   */
  created_at?: string;
  /**
   * 状态检查的描述信息。
   */
  description?: string;
  /**
   * 状态检查结果。
   */
  state?: string;
  /**
   * 状态检查的详细信息链接地址。
   */
  target_url?: string;
  /**
   * 最后更新时间。
   */
  updated_at?: string;
}
