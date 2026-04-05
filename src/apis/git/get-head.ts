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
 * @Source /{repo}/-/git/head
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { OpenapiHeadRef } from '../../interfaces/openapi.headref';
import { DieWebError } from '../../interfaces/die.weberror';

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description GetHeadRes Success Response Type
 */
export type GetHeadRes = OpenapiHeadRef;

/**
 * @description GetHeadError Error Response Type
 */
export type GetHeadError = DieWebError;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-code:r
* @tags Git
* @name getHead
* @summary 获取仓库默认分支。Get the default branch of the repository.
* @request get:/{repo}/-/git/head

----------------------------------
* @param {string} arg0
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function getHead(
  repo: string,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<GetHeadRes, GetHeadError>> {
  return await fetch.request<GetHeadRes, GetHeadError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/git/head`,
    _apiTag: '/{repo}/-/git/head',
    method: 'get'
  });
}
