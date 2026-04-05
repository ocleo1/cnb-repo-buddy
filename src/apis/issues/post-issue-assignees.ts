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
 * @Source /{repo}/-/issues/{number}/assignees
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { ApiPostIssueAssigneesForm } from '../../interfaces/api.postissueassigneesform';
import { ApiIssueDetail } from '../../interfaces/api.issuedetail';
import { DieWebError } from '../../interfaces/die.weberror';

/**
 * @description postIssueAssignees request params
 */
export interface PostIssueAssigneesParams {
  /**
   * @description 不带.git后缀的仓库名称。格式：`组织名称/仓库名称`
   */
  repo: string;

  /**
   * @description Issue唯一标识编号。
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
 * @description PostIssueAssigneesRes Success Response Type
 */
export type PostIssueAssigneesRes = ApiIssueDetail;

/**
 * @description PostIssueAssigneesError Error Response Type
 */
export type PostIssueAssigneesError = DieWebError;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-issue:rw
* @tags Issues
* @name postIssueAssignees
* @summary 添加处理人到指定的 issue。  Adds up to assignees to a issue, Users already assigned to an issue are not replaced.
* @request post:/{repo}/-/issues/{number}/assignees

----------------------------------
* @param {PostIssueAssigneesParams} arg0 - postIssueAssignees request params
* @param {ApiPostIssueAssigneesForm} arg1
* @param {RequestConfig} arg2 - Other reuqest params
*/
export async function postIssueAssignees(
  { repo, number }: PostIssueAssigneesParams,
  post_issue_assignees_form: ApiPostIssueAssigneesForm,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<PostIssueAssigneesRes, PostIssueAssigneesError>> {
  return await fetch.request<PostIssueAssigneesRes, PostIssueAssigneesError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/issues/${number}/assignees`,
    _apiTag: '/{repo}/-/issues/{number}/assignees',
    method: 'post',
    data: post_issue_assignees_form
  });
}
