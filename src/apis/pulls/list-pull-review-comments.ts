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
 * @Source /{repo}/-/pulls/{number}/reviews/{review_id}/comments
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { ApiPullReviewComment } from '../../interfaces/api.pullreviewcomment';
import { DieWebError } from '../../interfaces/die.weberror';

/**
 * @description listPullReviewComments request params
 */
export interface ListPullReviewCommentsParams {
  /**
   * @description 不带.git后缀的仓库名称。格式：`组织名称/仓库名称`
   */
  repo: string;

  /**
   * @description Pull唯一标识编号。
   */
  number: number;

  /**
   * @description PullReview唯一标识编号。
   */
  review_id: number;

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
 * @description ListPullReviewCommentsRes Success Response Type
 */
export type ListPullReviewCommentsRes = ApiPullReviewComment[];

/**
 * @description ListPullReviewCommentsError Error Response Type
 */
export type ListPullReviewCommentsError = DieWebError;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-notes:r
* @tags Pulls
* @name listPullReviewComments
* @summary 查询指定合并请求评审评论列表。List pull review comments.
* @request get:/{repo}/-/pulls/{number}/reviews/{review_id}/comments

----------------------------------
* @param {ListPullReviewCommentsParams} arg0 - listPullReviewComments request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function listPullReviewComments(
  { repo, number, review_id, ...query }: ListPullReviewCommentsParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<ListPullReviewCommentsRes, ListPullReviewCommentsError>> {
  return await fetch.request<ListPullReviewCommentsRes, ListPullReviewCommentsError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/pulls/${number}/reviews/${review_id}/comments`,
    _apiTag: '/{repo}/-/pulls/{number}/reviews/{review_id}/comments',
    method: 'get',
    params: query
  });
}
