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
 * @Source api.PullRequestComment
 */

import { ApiUserInfo } from './api.userinfo';
import { GitWoaComCnbMonorepoGitInternalAppGitServiceBffApiSceneReaction } from './git_woa_com_cnb_monorepo_git_internal_app_git_service_bff_api.scenereaction';
export interface ApiPullRequestComment {
  /**
   * 评论作者信息。
   */
  author?: ApiUserInfo;
  /**
   * 评论内容。
   */
  body?: string;
  /**
   * 创建时间。
   */
  created_at?: string;
  /**
   * 合并请求评论的唯一标识符。
   */
  id?: string;
  /**
   * Reaction 数量列表。
   */
  reactions?: GitWoaComCnbMonorepoGitInternalAppGitServiceBffApiSceneReaction[];
  /**
   * 最后更新时间。
   */
  updated_at?: string;
}
