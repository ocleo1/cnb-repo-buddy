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
 * @Source /{repo}/-/pulls/{number}/commits
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { ApiCommit } from '../../interfaces/api.commit';
import { DieWebError } from '../../interfaces/die.weberror';

/**
 * @description listPullCommits request params
 */
export interface ListPullCommitsParams {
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
 * @description ListPullCommitsRes Success Response Type
 */
export type ListPullCommitsRes = ApiCommit[];

/**
 * @description ListPullCommitsError Error Response Type
 */
export type ListPullCommitsError = DieWebError;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-pr:r
* @tags Pulls
* @name listPullCommits
* @summary 查询指定合并请求的提交列表。Lists the commits in a specified pull request.
* @request get:/{repo}/-/pulls/{number}/commits

----------------------------------
* @param {ListPullCommitsParams} arg0 - listPullCommits request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function listPullCommits(
  { repo, number, ...query }: ListPullCommitsParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<ListPullCommitsRes, ListPullCommitsError>> {
  return await fetch.request<ListPullCommitsRes, ListPullCommitsError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/pulls/${number}/commits`,
    _apiTag: '/{repo}/-/pulls/{number}/commits',
    method: 'get',
    params: query
  });
}
