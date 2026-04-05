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
 * @Source /{repo}/-/pulls/{number}/merge
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { ApiMergePullRequest } from '../../interfaces/api.mergepullrequest';
import { ApiMergePullResponse } from '../../interfaces/api.mergepullresponse';
import { DieWebError } from '../../interfaces/die.weberror';

/**
 * @description mergePull request params
 */
export interface MergePullParams {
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
 * @description MergePullRes Success Response Type
 */
export type MergePullRes = ApiMergePullResponse;

/**
 * @description MergePullError Error Response Type
 */
export type MergePullError = DieWebError;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-pr:rw
* @tags Pulls
* @name mergePull
* @summary 合并一个合并请求。Merge a pull request.
* @request put:/{repo}/-/pulls/{number}/merge

----------------------------------
* @param {MergePullParams} arg0 - mergePull request params
* @param {ApiMergePullRequest} arg1
* @param {RequestConfig} arg2 - Other reuqest params
*/
export async function mergePull(
  { repo, number }: MergePullParams,
  merge_pull_request_form: ApiMergePullRequest,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<MergePullRes, MergePullError>> {
  return await fetch.request<MergePullRes, MergePullError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/pulls/${number}/merge`,
    _apiTag: '/{repo}/-/pulls/{number}/merge',
    method: 'put',
    data: merge_pull_request_form
  });
}
