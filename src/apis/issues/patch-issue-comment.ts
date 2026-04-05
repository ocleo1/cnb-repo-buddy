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
import { ApiPatchIssueCommentForm } from '../../interfaces/api.patchissuecommentform';
import { ApiIssueComment } from '../../interfaces/api.issuecomment';
import { DieWebError } from '../../interfaces/die.weberror';

/**
 * @description patchIssueComment request params
 */
export interface PatchIssueCommentParams {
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
 * @description PatchIssueCommentRes Success Response Type
 */
export type PatchIssueCommentRes = ApiIssueComment;

/**
 * @description PatchIssueCommentError Error Response Type
 */
export type PatchIssueCommentError = DieWebError;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-notes:rw
* @tags Issues
* @name patchIssueComment
* @summary 修改一个 issue 评论。Update an issue comment.
* @request patch:/{repo}/-/issues/{number}/comments/{comment_id}

----------------------------------
* @param {PatchIssueCommentParams} arg0 - patchIssueComment request params
* @param {ApiPatchIssueCommentForm} arg1
* @param {RequestConfig} arg2 - Other reuqest params
*/
export async function patchIssueComment(
  { repo, number, comment_id }: PatchIssueCommentParams,
  patch_issue_comment_form: ApiPatchIssueCommentForm,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<PatchIssueCommentRes, PatchIssueCommentError>> {
  return await fetch.request<PatchIssueCommentRes, PatchIssueCommentError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/issues/${number}/comments/${comment_id}`,
    _apiTag: '/{repo}/-/issues/{number}/comments/{comment_id}',
    method: 'patch',
    data: patch_issue_comment_form
  });
}
