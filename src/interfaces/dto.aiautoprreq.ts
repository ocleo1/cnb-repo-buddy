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
 * @Source dto.AiAutoPrReq
 */

export interface DtoAiAutoPrReq {
  /**
   * 需求内容
   */
  body?: string;
  /**
   * 基于该分支编码并提交代码到随机分支，然后将随机分支提 PR 到该分支
   */
  branch?: string;
  /**
   * 需求来源，默认为 issue，其他来源的需求可写上，会出现在代码提交日志的描述信息里
   */
  source?: string;
  /**
   * 需求标题
   */
  title?: string;
  /**
   * 需求来源 URL 地址
   */
  url?: string;
}
