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
 * @Source dto.GroupSettingReq
 */

export interface DtoGroupSettingReq {
  /**
   * 组织限制指定邮箱认证才能加入
   */
  email_verification?: string[];
  /**
   * 组织保护开关，0 - 关闭，1 - 打开
   */
  group_protection?: number;
  /**
   * 是否对外隐藏组织成员，0 - 否, 1 - 是
   */
  hide_members?: number;
  /**
   * 是否对外隐藏子组织，0 - 否, 1 - 是
   */
  hide_sub_groups?: number;
  /**
   * 是否对外显示私有仓库水印，0 - 否, 1 - 是
   */
  show_private_repo_watermark?: number;
  /**
   * SettingValue 组织设置值，多个选项，用逗号拼接。可选值来自 SettingNamesArray 的值，e.g. disable_organization_readme,cloud_native_dev_only
   */
  values?: string;
}
