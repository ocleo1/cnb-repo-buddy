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
 * @Source api.CommitStatuses
 */

import { GitWoaComCnbMonorepoGitInternalAppVcsServiceBffApiCommitStatus } from './git_woa_com_cnb_monorepo_git_internal_app_vcs_service_bff_api.commitstatus';
export interface ApiCommitStatuses {
  /**
   * 提交的哈希值。
   */
  sha?: string;
  /**
   * 整体提交状态。
   */
  state?: string;
  /**
   * 具体的提交状态检查列表。
   */
  statuses?: GitWoaComCnbMonorepoGitInternalAppVcsServiceBffApiCommitStatus[];
}
