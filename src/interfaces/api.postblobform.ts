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
 * @Source api.PostBlobForm
 */

export interface ApiPostBlobForm {
  /**
   * Blob的内容。
   */
  content?: string;
  /**
   * 内容的编码格式。可选值：`utf-8`,`base64`
   * @default utf-8
   */
  encoding?: string;
}
