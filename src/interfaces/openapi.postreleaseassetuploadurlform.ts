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
 * @Source openapi.PostReleaseAssetUploadURLForm
 */

export interface OpenapiPostReleaseAssetUploadURLForm {
  /**
   * 附件名称。
   */
  asset_name?: string;
  /**
   * 是否覆盖同名附件。
   */
  overwrite?: boolean;
  /**
   * 附件大小，单位为字节。
   */
  size?: number;
  /**
   * 附件存在时间，单位为天
   */
  ttl?: number;
}
