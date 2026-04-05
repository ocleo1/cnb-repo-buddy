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
 * @Source dto.OrganizationAccess
 */

import { ConstantAccessRole } from '../enums/constant.accessrole';
export interface DtoOrganizationAccess {
  /**
   * AccessRole 用户在当前资源的最大权限
   */
  access_role?: ConstantAccessRole;
  all_member_count?: number;
  /**
   * 下面所有层级子组织
   */
  all_sub_group_count?: number;
  /**
   * 下面所有层级子任务
   */
  all_sub_mission_count?: number;
  all_sub_registry_count?: number;
  /**
   * 下面所有层级子仓库
   */
  all_sub_repo_count?: number;
  created_at?: string;
  description?: string;
  domain?: string;
  email?: string;
  follow_count?: number;
  freeze?: boolean;
  has_sub_group?: boolean;
  id?: string;
  member_count?: number;
  name?: string;
  path?: string;
  pinned?: boolean;
  pinned_time?: string;
  readme_repo_path?: string;
  remark?: string;
  site?: string;
  /**
   * 下一级子组织数量
   */
  sub_group_count?: number;
  sub_mission_count?: number;
  sub_registry_count?: number;
  /**
   * 下一级子仓库
   */
  sub_repo_count?: number;
  updated_at?: string;
  wechat_mp?: string;
}
