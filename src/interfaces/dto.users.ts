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
 * @Source dto.Users
 */

import { ConstantUserType } from '../enums/constant.usertype';
export interface DtoUsers {
  avatar?: string;
  created_at?: string;
  email?: string;
  freeze?: boolean;
  id?: string;
  locked?: boolean;
  nickname?: string;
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
