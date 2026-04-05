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
 * @Source dto.WorkspaceListResult
 */

import { DtoWorkspaceInfo } from './dto.workspaceinfo';
import { DtoWorkspacePageInfo } from './dto.workspacepageinfo';
export interface DtoWorkspaceListResult {
  /**
   * 是否有更多数据
   */
  hasMore?: boolean;
  /**
   * 云原生开发环境列表
   */
  list?: DtoWorkspaceInfo[];
  /**
   * 分页信息
   */
  pageInfo?: DtoWorkspacePageInfo;
  /**
   * 总数
   */
  total?: number;
}
