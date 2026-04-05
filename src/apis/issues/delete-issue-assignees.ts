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
import { ApiDeleteIssueAssigneesForm } from '../../interfaces/api.deleteissueassigneesform';
import { ApiIssueDetail } from '../../interfaces/api.issuedetail';
import { DieWebError } from '../../interfaces/die.weberror';

/**
 * @description deleteIssueAssignees request params
 */
export interface DeleteIssueAssigneesParams {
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
 * @description DeleteIssueAssigneesRes Success Response Type
 */
export type DeleteIssueAssigneesRes = ApiIssueDetail;

/**
 * @description DeleteIssueAssigneesError Error Response Type
 */
export type DeleteIssueAssigneesError = DieWebError;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-issue:rw
* @tags Issues
* @name deleteIssueAssignees
* @summary 删除 issue 中的处理人。 Removes one or more assignees from an issue.
* @request delete:/{repo}/-/issues/{number}/assignees

----------------------------------
* @param {DeleteIssueAssigneesParams} arg0 - deleteIssueAssignees request params
* @param {ApiDeleteIssueAssigneesForm} arg1
* @param {RequestConfig} arg2 - Other reuqest params
*/
export async function deleteIssueAssignees(
  { repo, number }: DeleteIssueAssigneesParams,
  delete_issue_assignees_form: ApiDeleteIssueAssigneesForm,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<DeleteIssueAssigneesRes, DeleteIssueAssigneesError>> {
  return await fetch.request<DeleteIssueAssigneesRes, DeleteIssueAssigneesError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/issues/${number}/assignees`,
    _apiTag: '/{repo}/-/issues/{number}/assignees',
    method: 'delete',
    data: delete_issue_assignees_form
  });
}
