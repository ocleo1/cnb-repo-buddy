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
 * @Source /{repo}/-/pulls/{number}/comments/{comment_id}
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { ApiPullRequestComment } from '../../interfaces/api.pullrequestcomment';
import { DieWebError } from '../../interfaces/die.weberror';

/**
 * @description getPullComment request params
 */
export interface GetPullCommentParams {
  /**
   * @description 不带.git后缀的仓库名称。格式：`组织名称/仓库名称`
   */
  repo: string;

  /**
   * @description Pull唯一标识编号。
   */
  number: string;

  /**
   * @description PullComment唯一标识编号。
   */
  comment_id: number;
}

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description GetPullCommentRes Success Response Type
 */
export type GetPullCommentRes = ApiPullRequestComment;

/**
 * @description GetPullCommentError Error Response Type
 */
export type GetPullCommentError = DieWebError;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-notes:r
* @tags Pulls
* @name getPullComment
* @summary 获取一个合并请求评论。Get a pull comment.
* @request get:/{repo}/-/pulls/{number}/comments/{comment_id}

----------------------------------
* @param {GetPullCommentParams} arg0 - getPullComment request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function getPullComment(
  { repo, number, comment_id }: GetPullCommentParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<GetPullCommentRes, GetPullCommentError>> {
  return await fetch.request<GetPullCommentRes, GetPullCommentError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/pulls/${number}/comments/${comment_id}`,
    _apiTag: '/{repo}/-/pulls/{number}/comments/{comment_id}',
    method: 'get'
  });
}
