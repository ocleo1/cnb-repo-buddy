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
 * @Source /{repo}/-/forks
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { DtoListForks } from '../../interfaces/dto.listforks';

/**
 * @description listForksRepos request params
 */
export interface ListForksReposParams {
  /**
   * @description 仓库路径。Repository path.
   */
  repo: string;

  /**
   * @description 是否从fork根节点开始展示。Whether to start from the root node of the fork.
   * @default false
   */
  start_from_root?: boolean;

  /**
   * @description 页码。Pagination page number.
   * @default 1
   */
  page?: number;

  /**
   * @description 每页大小。Pagination page size.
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
 * @description ListForksReposRes Success Response Type
 */
export type ListForksReposRes = DtoListForks;

/**
 * @description ListForksReposError Error Response Type
 */
export type ListForksReposError = unknown;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-base-info:r
* @tags Repositories
* @name listForksRepos
* @summary 获取指定仓库的 fork 列表。Get fork list for specified repository.
* @request get:/{repo}/-/forks

----------------------------------
* @param {ListForksReposParams} arg0 - listForksRepos request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function listForksRepos(
  { repo, ...query }: ListForksReposParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<ListForksReposRes, ListForksReposError>> {
  return await fetch.request<ListForksReposRes, ListForksReposError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/forks`,
    _apiTag: '/{repo}/-/forks',
    method: 'get',
    params: query
  });
}
