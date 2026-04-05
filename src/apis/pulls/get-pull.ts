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
 * @Source /{repo}/-/pulls/{number}
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { ApiPull } from '../../interfaces/api.pull';
import { DieWebError } from '../../interfaces/die.weberror';

/**
 * @description getPull request params
 */
export interface GetPullParams {
  /**
   * @description 不带.git后缀的仓库名称。格式：`组织名称/仓库名称`
   */
  repo: string;

  /**
   * @description Pull唯一标识编号。
   */
  number: string;
}

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description GetPullRes Success Response Type
 */
export type GetPullRes = ApiPull;

/**
 * @description GetPullError Error Response Type
 */
export type GetPullError = DieWebError;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-pr:r
* @tags Pulls
* @name getPull
* @summary 查询指定合并请求。Get a pull request.
* @request get:/{repo}/-/pulls/{number}

----------------------------------
* @param {GetPullParams} arg0 - getPull request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function getPull(
  { repo, number }: GetPullParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<GetPullRes, GetPullError>> {
  return await fetch.request<GetPullRes, GetPullError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/pulls/${number}`,
    _apiTag: '/{repo}/-/pulls/{number}',
    method: 'get'
  });
}
