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
 * @Source /{repo}/-/pulls
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { ApiPullCreationForm } from '../../interfaces/api.pullcreationform';
import { ApiPull } from '../../interfaces/api.pull';
import { DieWebError } from '../../interfaces/die.weberror';

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description PostPullRes Success Response Type
 */
export type PostPullRes = ApiPull;

/**
 * @description PostPullError Error Response Type
 */
export type PostPullError = DieWebError;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-pr:rw
* @tags Pulls
* @name postPull
* @summary 新增一个合并请求。Create a pull request.
* @request post:/{repo}/-/pulls

----------------------------------
* @param {string} arg0
* @param {ApiPullCreationForm} arg1
* @param {RequestConfig} arg2 - Other reuqest params
*/
export async function postPull(
  repo: string,
  post_pull_form: ApiPullCreationForm,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<PostPullRes, PostPullError>> {
  return await fetch.request<PostPullRes, PostPullError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/pulls`,
    _apiTag: '/{repo}/-/pulls',
    method: 'post',
    data: post_pull_form
  });
}
