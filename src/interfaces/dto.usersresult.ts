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
 * @Source dto.UsersResult
 */

import { ConstantUserType } from '../enums/constant.usertype';
export interface DtoUsersResult {
  address?: string;
  /**
   * 用户赞赏码状态，0-无赞赏码，1-有
   */
  appreciate_status?: number;
  avatar?: string;
  bio?: string;
  company?: string;
  created_at?: string;
  email?: string;
  follow_count?: number;
  follow_mission_count?: number;
  follow_repo_count?: number;
  follower_count?: number;
  freeze?: boolean;
  gender?: number;
  group_count?: number;
  id?: string;
  /**
   * 查询人是否follow了此用户
   */
  is_following?: boolean;
  location?: string;
  locked?: boolean;
  mission_count?: number;
  nickname?: string;
  public_mission_count?: number;
  public_registry_count?: number;
  public_repo_count?: number;
  readme_repo_path?: string;
  registry_count?: number;
  repo_count?: number;
  reward_amount?: number;
  reward_count?: number;
  site?: string;
  stars_count?: number;
  type?: ConstantUserType;
  username?: string;
  /**
   * 认证类型
   */
  verified?: number;
  /**
   * 认证过期时间
   */
  verified_expire_in?: string;
  wechat_mp?: string;
  wechat_mp_qrcode?: string;
}
