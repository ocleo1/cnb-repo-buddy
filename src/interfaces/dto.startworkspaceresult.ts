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
 * @Source dto.StartWorkspaceResult
 */

export interface DtoStartWorkspaceResult {
  /**
   * 仅新创建开发环境时返回，表示创建开发环境的流水线日志地址
   */
  buildLogUrl?: string;
  /**
   * 仅新创建开发环境时返回，表示创建开发环境的提示信息
   */
  message?: string;
  /**
   * 仅新创建开发环境时返回，表示创建开发环境的流水线 sn
   */
  sn?: string;
  /**
   * 如果存在开发环境，则返回 WebIDE 访问 url；如果不存在开发环境，则返回启动云原生开发的 loading 页面 url 地址
   */
  url?: string;
}
