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
import { OpenapiPostReleaseForm } from '../../interfaces/openapi.postreleaseform';
import { ApiRelease } from '../../interfaces/api.release';
import { DieWebError } from '../../interfaces/die.weberror';

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description PostReleaseRes Success Response Type
 */
export type PostReleaseRes = ApiRelease;

/**
 * @description PostReleaseError Error Response Type
 */
export type PostReleaseError = DieWebError;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-code:rw
* @tags Releases
* @name postRelease
* @summary 新增一个 release。Create a release.
* @request post:/{repo}/-/releases

----------------------------------
* @param {string} arg0
* @param {OpenapiPostReleaseForm} arg1
* @param {RequestConfig} arg2 - Other reuqest params
*/
export async function postRelease(
  repo: string,
  create_release_form: OpenapiPostReleaseForm,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<PostReleaseRes, PostReleaseError>> {
  return await fetch.request<PostReleaseRes, PostReleaseError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/releases`,
    _apiTag: '/{repo}/-/releases',
    method: 'post',
    data: create_release_form
  });
}
