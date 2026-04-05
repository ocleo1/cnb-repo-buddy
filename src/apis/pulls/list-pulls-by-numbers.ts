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
 * @Source /{repo}/-/pull-in-batch
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { ApiPullRequestInfo } from '../../interfaces/api.pullrequestinfo';
import { DieWebError } from '../../interfaces/die.weberror';

/**
 * @description listPullsByNumbers request params
 */
export interface ListPullsByNumbersParams {
  /**
   * @description 不带.git后缀的仓库名称。格式：`组织名称/仓库名称`
   */
  repo: string;

  /**
   * @description Pull唯一标识编号
   */
  n: number[];
}

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description ListPullsByNumbersRes Success Response Type
 */
export type ListPullsByNumbersRes = ApiPullRequestInfo[];

/**
 * @description ListPullsByNumbersError Error Response Type
 */
export type ListPullsByNumbersError = DieWebError;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-pr:r
* @tags Pulls
* @name listPullsByNumbers
* @summary 根据 number 列表查询合并请求列表。List pull requests by numbers.
* @request get:/{repo}/-/pull-in-batch

----------------------------------
* @param {ListPullsByNumbersParams} arg0 - listPullsByNumbers request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function listPullsByNumbers(
  { repo, ...query }: ListPullsByNumbersParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<ListPullsByNumbersRes, ListPullsByNumbersError>> {
  return await fetch.request<ListPullsByNumbersRes, ListPullsByNumbersError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/pull-in-batch`,
    _apiTag: '/{repo}/-/pull-in-batch',
    method: 'get',
    params: query
  });
}
