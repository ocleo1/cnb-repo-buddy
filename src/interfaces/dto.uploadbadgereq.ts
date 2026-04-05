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
 * @Source dto.UploadBadgeReq
 */

export interface DtoUploadBadgeReq {
  /**
   * 徽章 key。目前允许上传的 key 包括：security/tca
   */
  key?: string;
  /**
   * 是否上传 latest 徽章。默认为 false：不上传 latest，仅上传 commitid 对应的徽章；true：上传 latest 和 commitid 对应的徽章
   */
  latest?: boolean;
  /**
   * 点击徽章右侧的跳转链接
   */
  link?: string;
  /**
   * 徽章右侧显示内容
   */
  message?: string;
  /**
   * commit id
   */
  sha?: string;
  /**
   * 徽章数值，不传默认用 message 代替
   */
  value?: number;
}
