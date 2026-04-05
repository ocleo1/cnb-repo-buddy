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
 * @Source dto.Missions4User
 */

import { ConstantAccessRole } from '../enums/constant.accessrole';
import { ConstantVisibility } from '../enums/constant.visibility';
export interface DtoMissions4User {
  access?: ConstantAccessRole;
  created_at?: string;
  description?: string;
  freeze?: boolean;
  id?: string;
  name?: string;
  path?: string;
  pinned?: boolean;
  pinned_time?: string;
  star_time?: string;
  stared?: boolean;
  updated_at?: string;
  visibility_level?: ConstantVisibility;
}
