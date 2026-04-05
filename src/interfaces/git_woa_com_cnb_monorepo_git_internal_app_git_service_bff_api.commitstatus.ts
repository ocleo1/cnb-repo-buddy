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
 * @Source git_woa_com_cnb_monorepo_git_internal_app_git_service_bff_api.CommitStatus
 */

export interface GitWoaComCnbMonorepoGitInternalAppGitServiceBffApiCommitStatus {
  /**
   * 提交状态上下文标识符。
   */
  context?: string;
  /**
   * 创建时间。
   */
  created_at?: string;
  /**
   * 提交状态描述信息。
   */
  description?: string;
  /**
   * 提交状态。枚举值：`pending`,`success`,`failure`,`error`,`skip`
   */
  state?: string;
  /**
   * 提交状态详情链接。
   */
  target_url?: string;
  /**
   * 更新时间。
   */
  updated_at?: string;
}
