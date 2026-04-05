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
 * @Source /users/{username}/stared-repos
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { DtoRepos4User } from '../../interfaces/dto.repos4user';

/**
 * @description getUserStaredRepos request params
 */
export interface GetUserStaredReposParams {
  /**
   * @description UserName
   */
  username: string;

  /**
   * @description 过滤仓库。Filter by repositories
   * @default
   */
  search?: string;

  /**
   * @description 仓库类型标记，逗号分隔。Repository type flags, comma separated
   * @default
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
   * @description Ordering
   * @default false
   */
  desc?: boolean;

  /**
   * @description Order field
   * @default last_updated_at
   */
  order_by?: 'created_at' | 'last_updated_at' | 'stars' | 'forks';
}

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description GetUserStaredReposRes Success Response Type
 */
export type GetUserStaredReposRes = DtoRepos4User[];

/**
 * @description GetUserStaredReposError Error Response Type
 */
export type GetUserStaredReposError = unknown;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* account-engage:r
* @tags Starring
* @name getUserStaredRepos
* @summary 获取指定用户的 star 仓库列表。Get the list of repositories starred by the specified user.
* @request get:/users/{username}/stared-repos

----------------------------------
* @param {GetUserStaredReposParams} arg0 - getUserStaredRepos request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function getUserStaredRepos(
  { username, ...query }: GetUserStaredReposParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<GetUserStaredReposRes, GetUserStaredReposError>> {
  return await fetch.request<GetUserStaredReposRes, GetUserStaredReposError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/users/${username}/stared-repos`,
    _apiTag: '/users/{username}/stared-repos',
    method: 'get',
    params: query
  });
}
