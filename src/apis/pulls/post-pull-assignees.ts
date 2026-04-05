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
import { ApiPostPullAssigneesForm } from '../../interfaces/api.postpullassigneesform';
import { ApiPull } from '../../interfaces/api.pull';
import { DieWebError } from '../../interfaces/die.weberror';

/**
 * @description postPullAssignees request params
 */
export interface PostPullAssigneesParams {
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
 * @description PostPullAssigneesRes Success Response Type
 */
export type PostPullAssigneesRes = ApiPull;

/**
 * @description PostPullAssigneesError Error Response Type
 */
export type PostPullAssigneesError = DieWebError;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-pr:rw
* @tags Pulls
* @name postPullAssignees
* @summary 添加处理人到指定的合并请求。 Adds up to assignees to a pull request. Users already assigned to an issue are not replaced.
* @request post:/{repo}/-/pulls/{number}/assignees

----------------------------------
* @param {PostPullAssigneesParams} arg0 - postPullAssignees request params
* @param {ApiPostPullAssigneesForm} arg1
* @param {RequestConfig} arg2 - Other reuqest params
*/
export async function postPullAssignees(
  { repo, number }: PostPullAssigneesParams,
  post_pull_assignees_form: ApiPostPullAssigneesForm,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<PostPullAssigneesRes, PostPullAssigneesError>> {
  return await fetch.request<PostPullAssigneesRes, PostPullAssigneesError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/pulls/${number}/assignees`,
    _apiTag: '/{repo}/-/pulls/{number}/assignees',
    method: 'post',
    data: post_pull_assignees_form
  });
}
