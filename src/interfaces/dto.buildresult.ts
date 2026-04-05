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
 * @Source dto.BuildResult
 */

export interface DtoBuildResult {
  /**
   * 构建链接
   */
  buildLogUrl?: string;
  /**
   * 构建信息
   */
  message?: string;
  /**
   * 构建号
   */
  sn?: string;
  /**
   * 构建是否触发成功，不代表构建结果
   */
  success?: boolean;
}
