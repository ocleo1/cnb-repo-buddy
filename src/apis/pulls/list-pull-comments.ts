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
 * @Source /{repo}/-/pulls/{number}/comments
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { ApiPullRequestComment } from '../../interfaces/api.pullrequestcomment';
import { DieWebError } from '../../interfaces/die.weberror';

/**
 * @description listPullComments request params
 */
export interface ListPullCommentsParams {
  /**
   * @description 不带.git后缀的仓库名称。格式：`组织名称/仓库名称`
   */
  repo: string;

  /**
   * @description Pull唯一标识编号。
   */
  number: string;

  /**
   * @description 分页页码。
   * @default 1
   */
  page?: number;

  /**
   * @description 分页页大小。
   * @default 10
   */
  page_size?: number;
}

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description ListPullCommentsRes Success Response Type
 */
export type ListPullCommentsRes = ApiPullRequestComment[];

/**
 * @description ListPullCommentsError Error Response Type
 */
export type ListPullCommentsError = DieWebError;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-notes:r
* @tags Pulls
* @name listPullComments
* @summary 查询合并请求评论列表。List pull comments requests.
* @request get:/{repo}/-/pulls/{number}/comments

----------------------------------
* @param {ListPullCommentsParams} arg0 - listPullComments request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function listPullComments(
  { repo, number, ...query }: ListPullCommentsParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<ListPullCommentsRes, ListPullCommentsError>> {
  return await fetch.request<ListPullCommentsRes, ListPullCommentsError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/pulls/${number}/comments`,
    _apiTag: '/{repo}/-/pulls/{number}/comments',
    method: 'get',
    params: query
  });
}
