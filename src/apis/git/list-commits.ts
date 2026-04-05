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
 * @Source /{repo}/-/git/commits
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { ApiCommit } from '../../interfaces/api.commit';
import { DieWebError } from '../../interfaces/die.weberror';

/**
 * @description listCommits request params
 */
export interface ListCommitsParams {
  /**
   * @description 不带.git后缀的仓库名称。格式：`组织名称/仓库名称`
   */
  repo: string;

  /**
   * @description 提交标识符。格式：`分支名称`,`提交哈希值`
   */
  sha?: string;

  /**
   * @description 作者匹配模式，支持Git原生正则表达式匹配作者信息。
   */
  author?: string;

  /**
   * @description 提交者匹配模式，支持Git原生正则表达式匹配提交者信息。
   */
  committer?: string;

  /**
   * @description 提交时间起始范围。示例：`2025-01-01T00:00:00Z`
   */
  since?: string;

  /**
   * @description 提交时间结束范围。示例：`2025-12-31T23:59:59Z`
   */
  until?: string;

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
 * @description ListCommitsRes Success Response Type
 */
export type ListCommitsRes = ApiCommit[];

/**
 * @description ListCommitsError Error Response Type
 */
export type ListCommitsError = DieWebError;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-code:r
* @tags Git
* @name listCommits
* @summary 查询 commit 列表。List commits.
* @request get:/{repo}/-/git/commits

----------------------------------
* @param {ListCommitsParams} arg0 - listCommits request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function listCommits(
  { repo, ...query }: ListCommitsParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<ListCommitsRes, ListCommitsError>> {
  return await fetch.request<ListCommitsRes, ListCommitsError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/git/commits`,
    _apiTag: '/{repo}/-/git/commits',
    method: 'get',
    params: query
  });
}
