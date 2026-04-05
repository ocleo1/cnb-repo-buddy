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
 * @Source dto.AssetRecords
 */

import { DtoAssetRecordType } from '../enums/dto.assetrecordtype';
export interface DtoAssetRecords {
  created_at?: string;
  id?: string;
  /**
   * 来源地址，例如 release 附件的来源地址是对应的 release 页面。issue和pr文件没有。
   */
  origin_path?: string;
  path?: string;
  /**
   * 资源类型，slug_img和slug_file可调用DeleteAsset接口直接删除该资源，repo_release和repo_commit则不行
   */
  record_type?: DtoAssetRecordType;
  referer?: string;
  size_in_byte?: number;
}
