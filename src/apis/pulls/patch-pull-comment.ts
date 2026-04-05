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
import { ApiPatchPullCommentForm } from '../../interfaces/api.patchpullcommentform';
import { ApiPullRequestComment } from '../../interfaces/api.pullrequestcomment';
import { DieWebError } from '../../interfaces/die.weberror';

/**
 * @description patchPullComment request params
 */
export interface PatchPullCommentParams {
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
 * @description PatchPullCommentRes Success Response Type
 */
export type PatchPullCommentRes = ApiPullRequestComment;

/**
 * @description PatchPullCommentError Error Response Type
 */
export type PatchPullCommentError = DieWebError;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-notes:rw
* @tags Pulls
* @name patchPullComment
* @summary 更新一个合并请求评论。Update a pull comment.
* @request patch:/{repo}/-/pulls/{number}/comments/{comment_id}

----------------------------------
* @param {PatchPullCommentParams} arg0 - patchPullComment request params
* @param {ApiPatchPullCommentForm} arg1
* @param {RequestConfig} arg2 - Other reuqest params
*/
export async function patchPullComment(
  { repo, number, comment_id }: PatchPullCommentParams,
  patch_pull_comment_form: ApiPatchPullCommentForm,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<PatchPullCommentRes, PatchPullCommentError>> {
  return await fetch.request<PatchPullCommentRes, PatchPullCommentError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/pulls/${number}/comments/${comment_id}`,
    _apiTag: '/{repo}/-/pulls/{number}/comments/{comment_id}',
    method: 'patch',
    data: patch_pull_comment_form
  });
}
