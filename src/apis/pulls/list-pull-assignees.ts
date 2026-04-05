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
 * @Source /{repo}/-/pulls/{number}/assignees
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { ApiUserInfo } from '../../interfaces/api.userinfo';
import { DieWebError } from '../../interfaces/die.weberror';

/**
 * @description listPullAssignees request params
 */
export interface ListPullAssigneesParams {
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
 * @description ListPullAssigneesRes Success Response Type
 */
export type ListPullAssigneesRes = ApiUserInfo[];

/**
 * @description ListPullAssigneesError Error Response Type
 */
export type ListPullAssigneesError = DieWebError;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-pr:r
* @tags Pulls
* @name listPullAssignees
* @summary 查询指定合并请求的处理人。List repository pull request assignees.
* @request get:/{repo}/-/pulls/{number}/assignees

----------------------------------
* @param {ListPullAssigneesParams} arg0 - listPullAssignees request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function listPullAssignees(
  { repo, number }: ListPullAssigneesParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<ListPullAssigneesRes, ListPullAssigneesError>> {
  return await fetch.request<ListPullAssigneesRes, ListPullAssigneesError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/pulls/${number}/assignees`,
    _apiTag: '/{repo}/-/pulls/{number}/assignees',
    method: 'get'
  });
}
