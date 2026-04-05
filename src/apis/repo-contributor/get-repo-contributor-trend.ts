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
 * @Source /{slug}/-/contributor/trend
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { WebRepoContribTrend } from '../../interfaces/web.repocontribtrend';
import { DieWebError } from '../../interfaces/die.weberror';

/**
 * @description getRepoContributorTrend request params
 */
export interface GetRepoContributorTrendParams {
  /**
   * @description slug
   */
  slug: string;

  /**
   * @description limit, 0~100
   * @default 14
   */
  limit?: number;

  /**
   * @description exclude_external_users, true|false
   * @default false
   */
  exclude_external_users?: boolean;
}

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description GetRepoContributorTrendRes Success Response Type
 */
export type GetRepoContributorTrendRes = WebRepoContribTrend;

/**
 * @description GetRepoContributorTrendError Error Response Type
 */
export type GetRepoContributorTrendError = DieWebError;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-code:r
* @tags RepoContributor
* @name getRepoContributorTrend
* @summary 查询仓库贡献者前 100 名的详细趋势数据。Query detailed trend data for top 100 contributors of the repository.
* @request get:/{slug}/-/contributor/trend

----------------------------------
* @param {GetRepoContributorTrendParams} arg0 - getRepoContributorTrend request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function getRepoContributorTrend(
  { slug, ...query }: GetRepoContributorTrendParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<GetRepoContributorTrendRes, GetRepoContributorTrendError>> {
  return await fetch.request<GetRepoContributorTrendRes, GetRepoContributorTrendError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${slug}/-/contributor/trend`,
    _apiTag: '/{slug}/-/contributor/trend',
    method: 'get',
    params: query
  });
}
