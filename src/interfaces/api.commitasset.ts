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
 * @Source api.CommitAsset
 */

import { ApiUserInfo } from './api.userinfo';
export interface ApiCommitAsset {
  /**
   * 提交附件作者信息。
   */
  author?: ApiUserInfo;
  /**
   * 附件内容类型。
   */
  content_type?: string;
  /**
   * 附件创建时间。
   */
  created_at?: string;
  /**
   * 下载次数。
   */
  download_count?: number;
  /**
   * 附件哈希算法。
   */
  hash_algo?: string;
  /**
   * 附件哈希值。
   */
  hash_value?: string;
  /**
   * 附件唯一标识符。
   */
  id?: string;
  /**
   * 附件名称。
   */
  name?: string;
  /**
   * 附件路径。
   */
  path?: string;
  /**
   * 附件大小（字节）。
   */
  size_in_byte?: number;
  /**
   * 附件更新时间。
   */
  updated_at?: string;
}
