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
 * @Source /user/stared-repos
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { DtoRepos4User } from '../../interfaces/dto.repos4user';

/**
 * @description getUserAllStaredRepos request params
 */
export interface GetUserAllStaredReposParams {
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
   * @description 排序顺序。Ordering.
   * @default false
   */
  desc?: boolean;

  /**
   * @description Order field
   * @default last_updated_at
   */
  order_by?: 'created_at' | 'last_updated_at' | 'stared_time' | 'stars' | 'forks';
}

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description GetUserAllStaredReposRes Success Response Type
 */
export type GetUserAllStaredReposRes = DtoRepos4User[];

/**
 * @description GetUserAllStaredReposError Error Response Type
 */
export type GetUserAllStaredReposError = unknown;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* account-engage:r
* @tags Starring
* @name getUserAllStaredRepos
* @summary 获取当前用户 star 的仓库列表。List all stared repositories.
* @request get:/user/stared-repos

----------------------------------
* @param {GetUserAllStaredReposParams} arg0 - getUserAllStaredRepos request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function getUserAllStaredRepos(
  { ...query }: GetUserAllStaredReposParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<GetUserAllStaredReposRes, GetUserAllStaredReposError>> {
  return await fetch.request<GetUserAllStaredReposRes, GetUserAllStaredReposError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: '/user/stared-repos',
    _apiTag: '/user/stared-repos',
    method: 'get',
    params: query
  });
}
