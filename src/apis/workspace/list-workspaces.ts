// @ts-nocheck
/* tslint:disable */
/* eslint-disable */
/*
 * -------------------------------------------------------------------------
 * ## THIS FILE WAS GENERATED VIA CNB-API-GENERATE                        ##
 * ##                                                                     ##
 * ## AUTHOR: bapelin                                                     ##
 * ## SOURCE: https://cnb.woa.com/cnb/frontend-science/cnb-api-generate   ##
 * -------------------------------------------------------------------------
 * @Version 1.0.2
 * @Source /workspace/list
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { DtoWorkspaceListResult } from '../../interfaces/dto.workspacelistresult';

/**
 * @description listWorkspaces request params
 */
export interface ListWorkspacesParams {
  /**
   * @description Git branch name, e.g. "main"
   */
  branch?: string;

  /**
   * @description 查询结束时间。Query end time. format YYYY-MM-DD HH:mm:ssZZ, e.g. 2024-12-01 00:00:00+0800
   */
  end?: string;

  /**
   * @description Pagination page number, default(1)
   */
  page?: number;

  /**
   * @description Pagination page size, default(20), max(100)
   */
  page_size?: number;

  /**
   * @description Repository path, e.g. "groupname/reponame"
   */
  slug?: string;

  /**
   * @description 查询开始时间。Query start time. format YYYY-MM-DD HH:mm:ssZZ, e.g. 2024-12-01 00:00:00+0800
   */
  start?: string;

  /**
   * @description 开发环境状态，running: 开发环境已启动，closed：开发环境已关闭。Workspace status: "running" for started, "closed" for stopped.
   */
  status?: string;
}

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description ListWorkspacesRes Success Response Type
 */
export type ListWorkspacesRes = DtoWorkspaceListResult;

/**
 * @description ListWorkspacesError Error Response Type
 */
export type ListWorkspacesError = unknown;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* account-engage:r
* @tags Workspace
* @name listWorkspaces
* @summary 获取我的云原生开发环境列表。List my workspaces.
* @request get:/workspace/list

----------------------------------
* @param {ListWorkspacesParams} arg0 - listWorkspaces request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function listWorkspaces(
  { ...query }: ListWorkspacesParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<ListWorkspacesRes, ListWorkspacesError>> {
  return await fetch.request<ListWorkspacesRes, ListWorkspacesError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: '/workspace/list',
    _apiTag: '/workspace/list',
    method: 'get',
    params: query
  });
}
