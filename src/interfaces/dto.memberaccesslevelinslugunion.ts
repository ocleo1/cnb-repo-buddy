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
 * @Source dto.MemberAccessLevelInSlugUnion
 */

import { ConstantAccessRole } from '../enums/constant.accessrole';
export interface DtoMemberAccessLevelInSlugUnion {
  access_level?: ConstantAccessRole;
  inherit?: boolean;
  read_privilege?: boolean;
  write_privilege?: boolean;
}
