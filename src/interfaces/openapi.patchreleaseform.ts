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
 * @Source openapi.PatchReleaseForm
 */

export interface OpenapiPatchReleaseForm {
  /**
   * 版本描述。
   */
  body?: string;
  /**
   * 是否为草稿版本。
   */
  draft?: boolean;
  /**
   * 是否设置为最新版本。可选值：`true`,`false`,`legacy`
   */
  make_latest?: string;
  /**
   * 版本标题。
   */
  name?: string;
  /**
   * 是否为预发布版本。
   */
  prerelease?: boolean;
}
