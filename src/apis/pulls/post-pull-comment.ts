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
 * @Source /{repo}/-/pulls/{number}/comments
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { ApiPullCommentCreationForm } from '../../interfaces/api.pullcommentcreationform';
import { ApiPullRequestComment } from '../../interfaces/api.pullrequestcomment';
import { DieWebError } from '../../interfaces/die.weberror';

/**
 * @description postPullComment request params
 */
export interface PostPullCommentParams {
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
 * @description PostPullCommentRes Success Response Type
 */
export type PostPullCommentRes = ApiPullRequestComment;

/**
 * @description PostPullCommentError Error Response Type
 */
export type PostPullCommentError = DieWebError;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-notes:rw
* @tags Pulls
* @name postPullComment
* @summary 新增一个合并请求评论。Create a pull comment.
* @request post:/{repo}/-/pulls/{number}/comments

----------------------------------
* @param {PostPullCommentParams} arg0 - postPullComment request params
* @param {ApiPullCommentCreationForm} arg1
* @param {RequestConfig} arg2 - Other reuqest params
*/
export async function postPullComment(
  { repo, number }: PostPullCommentParams,
  post_pull_comment_form: ApiPullCommentCreationForm,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<PostPullCommentRes, PostPullCommentError>> {
  return await fetch.request<PostPullCommentRes, PostPullCommentError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/pulls/${number}/comments`,
    _apiTag: '/{repo}/-/pulls/{number}/comments',
    method: 'post',
    data: post_pull_comment_form
  });
}
