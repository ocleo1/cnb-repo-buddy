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
 * @Source /{slug}/-/repos
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { DtoRepos4User } from '../../interfaces/dto.repos4user';

/**
 * @description getGroupSubRepos request params
 */
export interface GetGroupSubReposParams {
  /**
   * @description slug
   */
  slug: string;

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
   * @description Order field
   * @default last_updated_at
   */
  order_by?: 'created_at' | 'last_updated_at' | 'stars' | 'slug_path' | 'forks';

  /**
   * @description Ordering
   * @default false
   */
  desc?: boolean;

  /**
   * @description 查全部/查询直接属于当前组织的仓库/查询子组织的仓库。Get all/Get repos belong to current org or sub-organization
   */
  descendant?: 'all' | 'sub' | 'grand';

  /**
   * @description Key word
   */
  search?: string;
}

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description GetGroupSubReposRes Success Response Type
 */
export type GetGroupSubReposRes = DtoRepos4User[];

/**
 * @description GetGroupSubReposError Error Response Type
 */
export type GetGroupSubReposError = unknown;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* group-resource:r
* @tags Repositories
* @name getGroupSubRepos
* @summary 查询组织下访问用户有权限查看到仓库。List the repositories that the user has access to.
* @request get:/{slug}/-/repos

----------------------------------
* @param {GetGroupSubReposParams} arg0 - getGroupSubRepos request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function getGroupSubRepos(
  { slug, ...query }: GetGroupSubReposParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<GetGroupSubReposRes, GetGroupSubReposError>> {
  return await fetch.request<GetGroupSubReposRes, GetGroupSubReposError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${slug}/-/repos`,
    _apiTag: '/{slug}/-/repos',
    method: 'get',
    params: query
  });
}
