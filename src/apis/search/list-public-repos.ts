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
 * @Source /search/public-repos
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { DtoRepos4UserBase } from '../../interfaces/dto.repos4userbase';

/**
 * @description listPublicRepos request params
 */
export interface ListPublicReposParams {
  /**
   * @description key
   */
  key: string;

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
   * @description 排序类型，默认last_updated_at
   */
  order_by?: 'created_at' | 'last_updated_at' | 'stars' | 'forks';

  /**
   * @description 排序顺序
   * @default false
   */
  desc?: boolean;

  /**
   * @description 页码
   * @default 1
   */
  page?: number;

  /**
   * @description 每页数量
   * @default 10
   */
  page_size?: number;
}

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description ListPublicReposRes Success Response Type
 */
export type ListPublicReposRes = DtoRepos4UserBase[];

/**
 * @description ListPublicReposError Error Response Type
 */
export type ListPublicReposError = unknown;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-base-info:r
* @tags Search
* @name listPublicRepos
* @summary Search resource with the key
* @request get:/search/public-repos

----------------------------------
* @param {ListPublicReposParams} arg0 - listPublicRepos request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function listPublicRepos(
  { ...query }: ListPublicReposParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<ListPublicReposRes, ListPublicReposError>> {
  return await fetch.request<ListPublicReposRes, ListPublicReposError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: '/search/public-repos',
    _apiTag: '/search/public-repos',
    method: 'get',
    params: query
  });
}
