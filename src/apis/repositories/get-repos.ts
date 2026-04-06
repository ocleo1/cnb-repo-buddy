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
 * @Source /user/repos
 */

import type { IncomingMessage } from 'http';
import fetch, { baseURL } from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { DtoRepos4User } from '../../interfaces/dto.repos4user';
import { parseResponse } from '@/helpers/responseParser';

/**
 * @description getRepos request params
 */
export interface GetReposParams {
  /**
   * @description Pagination page number
   * @default 1
   */
  page?: number;

  /**
   * @description Pagination page size
   * @default 10
   */
  page_size?: number;

  /**
   * @description Filter by repositories
   * @default
   */
  search?: string;

  /**
   * @description RType
   */
  filter_type?: 'private' | 'public' | 'secret';

  /**
   * @description 最小仓库权限，默认owner。Minima repository permissions
   * @default Owner
   */
  role?: 'Guest' | 'Reporter' | 'Developer' | 'Master' | 'Owner';

  /**
   * @description 仓库类型标记，逗号分隔。Repository type flags, comma separated
   */
  flags?: 'KnowledgeBase' | 'NPC' | 'Skills';

  /**
   * @description flags 多值匹配模式。Flags match mode when multiple flags provided
   * @default intersection
   */
  flags_match?: 'intersection' | 'union';

  /**
   * @description 仓库状态。Repository status
   */
  status?: 'active' | 'archived';

  /**
   * @description Order field
   * @default last_updated_at
   */
  order_by?: 'created_at' | 'last_updated_at' | 'stars' | 'slug_path' | 'forks';

  /**
   * @description 排序顺序。Ordering.
   * @default false
   */
  desc?: boolean;
}

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description GetReposRes Success Response Type
 */
export type GetReposRes = DtoRepos4User[];

/**
 * @description GetReposError Error Response Type
 */
export type GetReposError = unknown;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* account-engage:r
* @tags Repositories
* @name getRepos
* @summary 获取当前用户拥有指定权限及其以上权限的仓库。List repositories owned by the current user with the specified permissions or higher.
* @request get:/user/repos

----------------------------------
* @param {GetReposParams} arg0 - getRepos request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function getRepos(
  { ...query }: GetReposParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<GetReposRes, GetReposError>> {
  return await fetch.request<GetReposRes, GetReposError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: '/user/repos',
    _apiTag: '/user/repos',
    method: 'get',
    params: query
  });
}

/**
 * @description 使用 Tauri fetch 获取当前用户仓库列表
 * @param params - Request params
 * @param headers - Request headers (should include Authorization)
 * @returns Promise with repositories list data
 */
export async function getReposWithFetch(
  params: GetReposParams = {},
  headers: Record<string, string> = {}
): Promise<CnbRequestResult<GetReposRes, GetReposError>> {
  const tauriHttp: typeof import('@tauri-apps/plugin-http') = await import('@tauri-apps/plugin-http');

  const url = new URL('/user/repos', baseURL);
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      url.searchParams.append(key, String(value));
    }
  });

  const response: Response = await tauriHttp.fetch(url.toString(), {
    method: 'GET',
    headers
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch repos: ${response.status} ${response.statusText}`);
  }

  return parseResponse<GetReposRes, GetReposError>(response);
}
