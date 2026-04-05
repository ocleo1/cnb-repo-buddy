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
import { ApiPullRequest } from '../../interfaces/api.pullrequest';
import { DieWebError } from '../../interfaces/die.weberror';

/**
 * @description listPulls request params
 */
export interface ListPullsParams {
  /**
   * @description 不带.git后缀的仓库名称。格式：`组织名称/仓库名称`
   */
  repo: string;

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

  /**
   * @description 合并请求状态过滤。可选值：`open`,`closed`,`all`
   * @default open
   */
  state?: string;

  /**
   * @description 作者名称过滤。示例值：`张三,李四`
   */
  authors?: string;

  /**
   * @description 评审人名称过滤，-表示无评审人。示例值：`张三,李四`,`-`
   */
  reviewers?: string;

  /**
   * @description 评审者操作符。示例值：`contains_any`,`contains_all`
   * @default contains_any
   */
  reviewers_operator?: string;

  /**
   * @description 处理人名称过滤，-表示无处理人。示例值：`张三,李四`,`-`
   */
  assignees?: string;

  /**
   * @description 处理人操作符。示例值：`contains_any`,`contains_all`
   * @default contains_any
   */
  assignees_operator?: string;

  /**
   * @description 标签过滤。示例值：`git,bug,feature`
   */
  labels?: string;

  /**
   * @description 标签操作符。示例值：`contains_any`,`contains_all`
   * @default contains_any
   */
  labels_operator?: string;

  /**
   * @description 目标分支引用。示例值：`master`
   */
  base_ref?: string;
}

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description ListPullsRes Success Response Type
 */
export type ListPullsRes = ApiPullRequest[];

/**
 * @description ListPullsError Error Response Type
 */
export type ListPullsError = DieWebError;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-pr:r
* @tags Pulls
* @name listPulls
* @summary 查询合并请求列表。List pull requests.
* @request get:/{repo}/-/pulls

----------------------------------
* @param {ListPullsParams} arg0 - listPulls request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function listPulls(
  { repo, ...query }: ListPullsParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<ListPullsRes, ListPullsError>> {
  return await fetch.request<ListPullsRes, ListPullsError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/pulls`,
    _apiTag: '/{repo}/-/pulls',
    method: 'get',
    params: query
  });
}
