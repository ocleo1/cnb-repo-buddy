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
 * @Source /{repo}/-/issues/{number}/comments
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { ApiPostIssueCommentForm } from '../../interfaces/api.postissuecommentform';
import { ApiIssueComment } from '../../interfaces/api.issuecomment';
import { DieWebError } from '../../interfaces/die.weberror';

/**
 * @description postIssueComment request params
 */
export interface PostIssueCommentParams {
  /**
   * @description 不带.git后缀的仓库名称。格式：`组织名称/仓库名称`
   */
  repo: string;

  /**
   * @description Issue唯一标识编号。
   */
  number: number;
}

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description PostIssueCommentRes Success Response Type
 */
export type PostIssueCommentRes = ApiIssueComment;

/**
 * @description PostIssueCommentError Error Response Type
 */
export type PostIssueCommentError = DieWebError;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-notes:rw
* @tags Issues
* @name postIssueComment
* @summary 创建一个 issue 评论。Create an issue comment.
* @request post:/{repo}/-/issues/{number}/comments

----------------------------------
* @param {PostIssueCommentParams} arg0 - postIssueComment request params
* @param {ApiPostIssueCommentForm} arg1
* @param {RequestConfig} arg2 - Other reuqest params
*/
export async function postIssueComment(
  { repo, number }: PostIssueCommentParams,
  post_issue_comment_form: ApiPostIssueCommentForm,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<PostIssueCommentRes, PostIssueCommentError>> {
  return await fetch.request<PostIssueCommentRes, PostIssueCommentError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/issues/${number}/comments`,
    _apiTag: '/{repo}/-/issues/{number}/comments',
    method: 'post',
    data: post_issue_comment_form
  });
}
