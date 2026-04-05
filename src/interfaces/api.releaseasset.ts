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
 * @Source api.ReleaseAsset
 */

import { ApiUserInfo } from './api.userinfo';
export interface ApiReleaseAsset {
  /**
   * 浏览器下载URL（通过主域名，用于用户直接访问）。
   */
  brower_download_url?: string;
  /**
   * 附件内容类型。
   */
  content_type?: string;
  /**
   * 创建时间。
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
  size?: number;
  /**
   * 更新时间。
   */
  updated_at?: string;
  /**
   * 附件上传者信息。
   */
  uploader?: ApiUserInfo;
  /**
   * API下载URL（通过API域名，用于程序化下载）。
   */
  url?: string;
}
