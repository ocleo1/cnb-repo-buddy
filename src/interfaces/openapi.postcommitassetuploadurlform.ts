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
 * @Source openapi.PostCommitAssetUploadURLForm
 */

export interface OpenapiPostCommitAssetUploadURLForm {
  /**
   * 附件名称
   */
  asset_name?: string;
  /**
   * 附件大小，单位为字节。 Attachment size, in bytes.
   */
  size?: number;
  /**
   * 附件存在时间，单位为天
   */
  ttl?: number;
}
