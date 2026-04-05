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
 * @Source /users/{username}/repos
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { DtoRepos4User } from '../../interfaces/dto.repos4user';

/**
 * @description getReposByUserName request params
 */
export interface GetReposByUserNameParams {
  /**
   * @description UserName
   */
  username: string;

  /**
   * @description Filter by repositories
   * @default
   */
  search?: string;

  /**
   * @description Repositories type
   */
  filter_type?: 'private' | 'public' | 'secret';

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
   * @description 最小仓库权限，默认owner。Minima repository permissions.
   * @default Owner
   */
  role?: 'Guest' | 'Reporter' | 'Developer' | 'Master' | 'Owner';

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
   * @description 排序顺序。Ordering.
   * @default false
   */
  desc?: boolean;

  /**
   * @description Order field
   * @default last_updated_at
   */
  order_by?: 'created_at' | 'last_updated_at' | 'stars' | 'slug_path' | 'forks';
}

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description GetReposByUserNameRes Success Response Type
 */
export type GetReposByUserNameRes = DtoRepos4User[];

/**
 * @description GetReposByUserNameError Error Response Type
 */
export type GetReposByUserNameError = unknown;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* account-engage:r
* @tags Repositories
* @name getReposByUserName
* @summary 获取指定用户有指定以上权限并且客人态可见的仓库。List repositories where the specified user has the specified permission level or higher and are visible to guests.
* @request get:/users/{username}/repos

----------------------------------
* @param {GetReposByUserNameParams} arg0 - getReposByUserName request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function getReposByUserName(
  { username, ...query }: GetReposByUserNameParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<GetReposByUserNameRes, GetReposByUserNameError>> {
  return await fetch.request<GetReposByUserNameRes, GetReposByUserNameError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/users/${username}/repos`,
    _apiTag: '/users/{username}/repos',
    method: 'get',
    params: query
  });
}
