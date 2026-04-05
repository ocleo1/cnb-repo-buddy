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
 * @Source openapi.CommitAssetUploadURL
 */

export interface OpenapiCommitAssetUploadURL {
  /**
   * URL过期时间，单位为秒。
   */
  expires_in_sec?: number;
  /**
   * 附件上传URL。
   */
  upload_url?: string;
  /**
   * 附件上传确认URL。
   */
  verify_url?: string;
}
