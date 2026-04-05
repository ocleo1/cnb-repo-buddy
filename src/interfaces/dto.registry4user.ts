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
 * @Source dto.Registry4User
 */

import { ConstantAccessRole } from '../enums/constant.accessrole';
import { DtoUsers } from './dto.users';
import { ConstantVisibility } from '../enums/constant.visibility';
export interface DtoRegistry4User {
  access?: ConstantAccessRole;
  /**
   * @default all
   */
  artifact_policy?: 'all' | 'snapshot' | 'release';
  created_at?: string;
  description?: string;
  freeze?: boolean;
  id?: string;
  kind?: string;
  last_push_time?: string;
  last_push_user?: DtoUsers;
  name?: string;
  /**
   * @default forbid
   */
  overwrite_policy?: 'forbid' | 'allow';
  path?: string;
  pinned?: boolean;
  pinned_time?: string;
  pkg_count?: number;
  star_time?: string;
  stared?: boolean;
  updated_at?: string;
  used_size?: number;
  visibility_level?: ConstantVisibility;
}
