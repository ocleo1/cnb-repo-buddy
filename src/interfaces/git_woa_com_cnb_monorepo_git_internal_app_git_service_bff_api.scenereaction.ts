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
 * @Source git_woa_com_cnb_monorepo_git_internal_app_git_service_bff_api.SceneReaction
 */

import { ApiUserInfo } from './api.userinfo';
export interface GitWoaComCnbMonorepoGitInternalAppGitServiceBffApiSceneReaction {
  /**
   * 该表情的数量。
   */
  count?: number;
  /**
   * 当前用户是否已使用该 Reaction。
   */
  has_reacted?: boolean;
  /**
   * Reaction 表情类型。
   */
  reaction?: string;
  /**
   * 最近使用该 Reaction 的用户列表。
   */
  top_users?: ApiUserInfo[];
}
