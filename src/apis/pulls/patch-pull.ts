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
import { ApiPatchPullRequest } from '../../interfaces/api.patchpullrequest';
import { ApiPull } from '../../interfaces/api.pull';
import { DieWebError } from '../../interfaces/die.weberror';

/**
 * @description patchPull request params
 */
export interface PatchPullParams {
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
 * @description PatchPullRes Success Response Type
 */
export type PatchPullRes = ApiPull;

/**
 * @description PatchPullError Error Response Type
 */
export type PatchPullError = DieWebError;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-pr:rw
* @tags Pulls
* @name patchPull
* @summary 更新一个合并请求。Update a pull request.
* @request patch:/{repo}/-/pulls/{number}

----------------------------------
* @param {PatchPullParams} arg0 - patchPull request params
* @param {ApiPatchPullRequest} arg1
* @param {RequestConfig} arg2 - Other reuqest params
*/
export async function patchPull(
  { repo, number }: PatchPullParams,
  update_pull_request_form: ApiPatchPullRequest,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<PatchPullRes, PatchPullError>> {
  return await fetch.request<PatchPullRes, PatchPullError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/pulls/${number}`,
    _apiTag: '/{repo}/-/pulls/{number}',
    method: 'patch',
    data: update_pull_request_form
  });
}
