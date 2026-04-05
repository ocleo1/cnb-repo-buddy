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
 * @Source /{repo}/-/pulls/{number}/labels
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { ApiLabel } from '../../interfaces/api.label';
import { DieWebError } from '../../interfaces/die.weberror';

/**
 * @description listPullLabels request params
 */
export interface ListPullLabelsParams {
  /**
   * @description 不带.git后缀的仓库名称。格式：`组织名称/仓库名称`
   */
  repo: string;

  /**
   * @description Pull唯一标识编号。
   */
  number: number;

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
 * @description ListPullLabelsRes Success Response Type
 */
export type ListPullLabelsRes = ApiLabel[];

/**
 * @description ListPullLabelsError Error Response Type
 */
export type ListPullLabelsError = DieWebError;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-pr:r
* @tags Pulls
* @name listPullLabels
* @summary 查询指定合并请求的标签列表。List labels for a pull.
* @request get:/{repo}/-/pulls/{number}/labels

----------------------------------
* @param {ListPullLabelsParams} arg0 - listPullLabels request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function listPullLabels(
  { repo, number, ...query }: ListPullLabelsParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<ListPullLabelsRes, ListPullLabelsError>> {
  return await fetch.request<ListPullLabelsRes, ListPullLabelsError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/pulls/${number}/labels`,
    _apiTag: '/{repo}/-/pulls/{number}/labels',
    method: 'get',
    params: query
  });
}
