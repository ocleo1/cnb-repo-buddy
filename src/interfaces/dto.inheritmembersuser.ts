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
 * @Source dto.InheritMembersUser
 */

import { ConstantAccessRole } from '../enums/constant.accessrole';
import { DtoUsers } from './dto.users';
import { ConstantUserType } from '../enums/constant.usertype';
export interface DtoInheritMembersUser {
  access_level?: ConstantAccessRole;
  avatar?: string;
  created_at?: string;
  email?: string;
  email_verification?: string;
  freeze?: boolean;
  id?: string;
  inviter?: DtoUsers;
  join_time?: string;
  locked?: boolean;
  nickname?: string;
  self_member?: boolean;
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
}
