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
 * @Source dto.WorkspaceDeleteReq
 */

export interface DtoWorkspaceDeleteReq {
  /**
   * 表示要删除的开发环境流水线 id，sn 和 pipelineId 二选一，优先使用 pipelineId
   */
  pipelineId?: string;
  /**
   * 表示要删除的开发环境流水线构建号，sn 和 pipelineId 二选一，优先使用 pipelineId
   */
  sn?: string;
}
