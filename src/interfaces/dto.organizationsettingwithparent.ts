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
 * @Source dto.OrganizationSettingWithParent
 */

import { OrganizationSettingValue } from '../enums/organization.settingvalue';
export interface DtoOrganizationSettingWithParent {
  /**
   * 上级group设置了hide_members为1，则下级都不能显示
   */
  can_show_members?: boolean;
  /**
   * 上级group设置了hide_sub_groups为1，则下级都不能显示
   */
  can_show_sub_groups?: boolean;
  can_show_watermark?: boolean;
  email_verification?: string[];
  group_protection?: number;
  /**
   * 是否对外隐藏组织成员，0 - 否, 1 - 是
   */
  hide_members?: number;
  /**
   * 是否对外隐藏子组织，0 - 否, 1 - 是
   */
  hide_sub_groups?: number;
  root_email_verification?: string[];
  root_group_protection?: boolean;
  root_values?: OrganizationSettingValue;
  show_private_repo_watermark?: number;
  values?: OrganizationSettingValue;
}
