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
 * @Source api.Release
 */

import { ApiReleaseAsset } from './api.releaseasset';
import { ApiUserInfo } from './api.userinfo';
export interface ApiRelease {
  /**
   * 附件列表。
   */
  assets?: ApiReleaseAsset[];
  /**
   * 作者信息。
   */
  author?: ApiUserInfo;
  /**
   * 版本描述。
   */
  body?: string;
  /**
   * 创建时间。
   */
  created_at?: string;
  /**
   * 是否为草稿版本。
   */
  draft?: boolean;
  /**
   * 版本唯一标识符。
   */
  id?: string;
  /**
   * 是否为最新版本。
   */
  is_latest?: boolean;
  /**
   * 版本标题。
   */
  name?: string;
  /**
   * 是否为预发布版本。
   */
  prerelease?: boolean;
  /**
   * 版本发布时间。
   */
  published_at?: string;
  /**
   * 标签与提交标识符。
   */
  tag_commitish?: string;
  /**
   * 标签名称。
   */
  tag_name?: string;
  /**
   * 更新时间。
   */
  updated_at?: string;
}
