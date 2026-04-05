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
import { ApiPullReviewCreationForm } from '../../interfaces/api.pullreviewcreationform';
import { DieWebError } from '../../interfaces/die.weberror';

/**
 * @description postPullReview request params
 */
export interface PostPullReviewParams {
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
 * @description PostPullReviewRes Success Response Type
 */
export type PostPullReviewRes = unknown;

/**
 * @description PostPullReviewError Error Response Type
 */
export type PostPullReviewError = DieWebError;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-notes:rw
* @tags Pulls
* @name postPullReview
* @summary 新增一次合并请求评审。Create a pull review.
* @request post:/{repo}/-/pulls/{number}/reviews

----------------------------------
* @param {PostPullReviewParams} arg0 - postPullReview request params
* @param {ApiPullReviewCreationForm} arg1
* @param {RequestConfig} arg2 - Other reuqest params
*/
export async function postPullReview(
  { repo, number }: PostPullReviewParams,
  post_pull_review_form: ApiPullReviewCreationForm,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<PostPullReviewRes, PostPullReviewError>> {
  return await fetch.request<PostPullReviewRes, PostPullReviewError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/pulls/${number}/reviews`,
    _apiTag: '/{repo}/-/pulls/{number}/reviews',
    method: 'post',
    data: post_pull_review_form
  });
}
