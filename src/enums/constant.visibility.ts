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
 * @Source constant.Visibility
 */

export enum ConstantVisibility {
  /* VisibilityPrivate 私有仓库 - 仓库的访问必须显式授予每个用户 */
  VisibilityPrivate = 'Private',
  /* VisibilityPublic 公共仓库 - 可以不经任何身份验证克隆该项目 */
  VisibilityPublic = 'Public',
  /* VisibilitySecret 加密仓库 - 仓库特定角色身份才能读取解密 */
  VisibilitySecret = 'Secret'
}
