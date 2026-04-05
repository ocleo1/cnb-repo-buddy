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
 * @Source /{repo}/-/pulls/{number}/reviews
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { ApiPullReview } from '../../interfaces/api.pullreview';
import { DieWebError } from '../../interfaces/die.weberror';

/**
 * @description listPullReviews request params
 */
export interface ListPullReviewsParams {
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
 * @description ListPullReviewsRes Success Response Type
 */
export type ListPullReviewsRes = ApiPullReview[];

/**
 * @description ListPullReviewsError Error Response Type
 */
export type ListPullReviewsError = DieWebError;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-notes:r
* @tags Pulls
* @name listPullReviews
* @summary 查询特定合并请求的评审列表。List pull reviews.
* @request get:/{repo}/-/pulls/{number}/reviews

----------------------------------
* @param {ListPullReviewsParams} arg0 - listPullReviews request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function listPullReviews(
  { repo, number, ...query }: ListPullReviewsParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<ListPullReviewsRes, ListPullReviewsError>> {
  return await fetch.request<ListPullReviewsRes, ListPullReviewsError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/pulls/${number}/reviews`,
    _apiTag: '/{repo}/-/pulls/{number}/reviews',
    method: 'get',
    params: query
  });
}
