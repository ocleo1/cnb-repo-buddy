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
 * @Source /user/autocomplete_source
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';

/**
 * @description autoCompleteSource request params
 */
export interface AutoCompleteSourceParams {
  /**
   * @description Source type
   * @default Group
   */
  source_type?: 'Group' | 'Repo';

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
   * @description Filter by resources.
   * @default
   */
  search?: string;

  /**
   * @description 最小仓库权限，默认owner。Minima repository permissions
   * @default Owner
   */
  access?: 'Guest' | 'Reporter' | 'Developer' | 'Master' | 'Owner';

  /**
   * @description Order field
   * @default created_at
   */
  order_by?: 'created_at' | 'slug_path';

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
 * @description AutoCompleteSourceRes Success Response Type
 */
export type AutoCompleteSourceRes = string[];

/**
 * @description AutoCompleteSourceError Error Response Type
 */
export type AutoCompleteSourceError = unknown;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* account-engage:r
* @tags Users
* @name autoCompleteSource
* @summary 查询当前用户用户拥有指定权限的所有资源列表。List resources that the current user has specified permissions for.
* @request get:/user/autocomplete_source

----------------------------------
* @param {AutoCompleteSourceParams} arg0 - autoCompleteSource request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function autoCompleteSource(
  { ...query }: AutoCompleteSourceParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<AutoCompleteSourceRes, AutoCompleteSourceError>> {
  return await fetch.request<AutoCompleteSourceRes, AutoCompleteSourceError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: '/user/autocomplete_source',
    _apiTag: '/user/autocomplete_source',
    method: 'get',
    params: query
  });
}
