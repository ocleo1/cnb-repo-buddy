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
 * @Source api.IssueComment
 */

import { ApiUserInfo } from './api.userinfo';
import { GitWoaComCnbMonorepoGitInternalAppVcsServiceBffApiSceneReaction } from './git_woa_com_cnb_monorepo_git_internal_app_vcs_service_bff_api.scenereaction';
export interface ApiIssueComment {
  /**
   * 发表评论的用户信息。
   */
  author?: ApiUserInfo;
  /**
   * 评论的内容。
   */
  body?: string;
  /**
   * 评论的创建时间。
   */
  created_at?: string;
  /**
   * 评论的唯一标识符。
   */
  id?: string;
  /**
   * Reaction 数量列表。
   */
  reactions?: GitWoaComCnbMonorepoGitInternalAppVcsServiceBffApiSceneReaction[];
  /**
   * 评论的更新时间。
   */
  updated_at?: string;
}
