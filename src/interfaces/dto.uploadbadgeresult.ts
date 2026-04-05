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
 * @Source dto.UploadBadgeResult
 */

export interface DtoUploadBadgeResult {
  /**
   * latest 对应的徽章 url 地址。如果没有传 latest: true，则该字段为空字符串
   */
  latest_url?: string;
  /**
   * commitid 对应的徽章 url 地址
   */
  url?: string;
}
