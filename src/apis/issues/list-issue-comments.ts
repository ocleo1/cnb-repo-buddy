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
 * @Source /{repo}/-/issues/{number}/comments
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { ApiIssueComment } from '../../interfaces/api.issuecomment';
import { DieWebError } from '../../interfaces/die.weberror';

/**
 * @description listIssueComments request params
 */
export interface ListIssueCommentsParams {
  /**
   * @description 不带.git后缀的仓库名称。格式：`组织名称/仓库名称`
   */
  repo: string;

  /**
   * @description Issue唯一标识编号。
   */
  number: number;

  /**
   * @description 排序方式。支持 created, updated 升序; -created, -updated 降序
   * @default created
   */
  sort?: string;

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
 * @description ListIssueCommentsRes Success Response Type
 */
export type ListIssueCommentsRes = ApiIssueComment[];

/**
 * @description ListIssueCommentsError Error Response Type
 */
export type ListIssueCommentsError = DieWebError;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-notes:r
* @tags Issues
* @name listIssueComments
* @summary 查询仓库的 issue 评论列表。List repository issue comments.
* @request get:/{repo}/-/issues/{number}/comments

----------------------------------
* @param {ListIssueCommentsParams} arg0 - listIssueComments request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function listIssueComments(
  { repo, number, ...query }: ListIssueCommentsParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<ListIssueCommentsRes, ListIssueCommentsError>> {
  return await fetch.request<ListIssueCommentsRes, ListIssueCommentsError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/issues/${number}/comments`,
    _apiTag: '/{repo}/-/issues/{number}/comments',
    method: 'get',
    params: query
  });
}
