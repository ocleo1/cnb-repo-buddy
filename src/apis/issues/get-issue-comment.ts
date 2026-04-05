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
 * @Source /{repo}/-/issues/{number}/comments/{comment_id}
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { ApiIssueComment } from '../../interfaces/api.issuecomment';
import { DieWebError } from '../../interfaces/die.weberror';

/**
 * @description getIssueComment request params
 */
export interface GetIssueCommentParams {
  /**
   * @description 不带.git后缀的仓库名称。格式：`组织名称/仓库名称`
   */
  repo: string;

  /**
   * @description Issue唯一标识编号。
   */
  number: number;

  /**
   * @description Issue评论唯一标识编号。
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
 * @description GetIssueCommentRes Success Response Type
 */
export type GetIssueCommentRes = ApiIssueComment;

/**
 * @description GetIssueCommentError Error Response Type
 */
export type GetIssueCommentError = DieWebError;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-notes:r
* @tags Issues
* @name getIssueComment
* @summary 获取指定 issue 评论。Get an issue comment.
* @request get:/{repo}/-/issues/{number}/comments/{comment_id}

----------------------------------
* @param {GetIssueCommentParams} arg0 - getIssueComment request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function getIssueComment(
  { repo, number, comment_id }: GetIssueCommentParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<GetIssueCommentRes, GetIssueCommentError>> {
  return await fetch.request<GetIssueCommentRes, GetIssueCommentError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/issues/${number}/comments/${comment_id}`,
    _apiTag: '/{repo}/-/issues/{number}/comments/{comment_id}',
    method: 'get'
  });
}
