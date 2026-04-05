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
 * @Source /{repo}/-/pulls/{number}/reviews/{review_id}/replies
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { ApiPostPullRequestReviewReplyForm } from '../../interfaces/api.postpullrequestreviewreplyform';
import { ApiPullReviewComment } from '../../interfaces/api.pullreviewcomment';
import { DieWebError } from '../../interfaces/die.weberror';

/**
 * @description postPullRequestReviewReply request params
 */
export interface PostPullRequestReviewReplyParams {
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
}

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description PostPullRequestReviewReplyRes Success Response Type
 */
export type PostPullRequestReviewReplyRes = ApiPullReviewComment;

/**
 * @description PostPullRequestReviewReplyError Error Response Type
 */
export type PostPullRequestReviewReplyError = DieWebError;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-notes:rw
* @tags Pulls
* @name postPullRequestReviewReply
* @summary 回复一个 review 评审
* @request post:/{repo}/-/pulls/{number}/reviews/{review_id}/replies

----------------------------------
* @param {PostPullRequestReviewReplyParams} arg0 - postPullRequestReviewReply request params
* @param {ApiPostPullRequestReviewReplyForm} arg1
* @param {RequestConfig} arg2 - Other reuqest params
*/
export async function postPullRequestReviewReply(
  { repo, number, review_id }: PostPullRequestReviewReplyParams,
  post_pull_request_review_reply_form: ApiPostPullRequestReviewReplyForm,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<PostPullRequestReviewReplyRes, PostPullRequestReviewReplyError>> {
  return await fetch.request<PostPullRequestReviewReplyRes, PostPullRequestReviewReplyError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/pulls/${number}/reviews/${review_id}/replies`,
    _apiTag: '/{repo}/-/pulls/{number}/reviews/{review_id}/replies',
    method: 'post',
    data: post_pull_request_review_reply_form
  });
}
