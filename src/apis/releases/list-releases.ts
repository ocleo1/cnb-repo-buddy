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
 * @Source /{repo}/-/releases
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { ApiRelease } from '../../interfaces/api.release';
import { DieWebError } from '../../interfaces/die.weberror';

/**
 * @description listReleases request params
 */
export interface ListReleasesParams {
  /**
   * @description 不带.git后缀的仓库名称。格式：`组织名称/仓库名称`
   */
  repo: string;

  /**
   * @description 分页页码。
   * @default 1
   */
  page?: number;

  /**
   * @description 分页页大小。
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
 * @description ListReleasesRes Success Response Type
 */
export type ListReleasesRes = ApiRelease[];

/**
 * @description ListReleasesError Error Response Type
 */
export type ListReleasesError = DieWebError;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-code:r
* @tags Releases
* @name listReleases
* @summary 查询 release 列表。List releases.
* @request get:/{repo}/-/releases

----------------------------------
* @param {ListReleasesParams} arg0 - listReleases request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function listReleases(
  { repo, ...query }: ListReleasesParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<ListReleasesRes, ListReleasesError>> {
  return await fetch.request<ListReleasesRes, ListReleasesError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/releases`,
    _apiTag: '/{repo}/-/releases',
    method: 'get',
    params: query
  });
}
