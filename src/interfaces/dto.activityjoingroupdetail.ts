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
 * @Source dto.ActivityJoinGroupDetail
 */

import { DtoOrganizationUnion } from './dto.organizationunion';
export interface DtoActivityJoinGroupDetail {
  create_at?: string;
  /**
   * 组织详情，组织被删后为 null
   */
  detail?: DtoOrganizationUnion;
  /**
   * 组织别名，组织被删除后才有值
   */
  remark?: string;
}
