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
 * @Source dto.UploadAssetsResponse
 */

import { DtoAssets } from './dto.assets';
export interface DtoUploadAssetsResponse {
  /**
   * 资源信息。
   */
  assets?: DtoAssets;
  /**
   * 上传表单参数。
   */
  form?: Record<string, string>;
  /**
   * 后续调用 confirm 接口用的。
   */
  token?: string;
  /**
   * 上传URL地址。
   */
  upload_url?: string;
}
