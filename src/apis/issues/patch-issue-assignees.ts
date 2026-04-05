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
import { ApiPatchIssueAssigneesForm } from '../../interfaces/api.patchissueassigneesform';
import { ApiIssueDetail } from '../../interfaces/api.issuedetail';
import { DieWebError } from '../../interfaces/die.weberror';

/**
 * @description patchIssueAssignees request params
 */
export interface PatchIssueAssigneesParams {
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
 * @description PatchIssueAssigneesRes Success Response Type
 */
export type PatchIssueAssigneesRes = ApiIssueDetail;

/**
 * @description PatchIssueAssigneesError Error Response Type
 */
export type PatchIssueAssigneesError = DieWebError;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-issue:rw
* @tags Issues
* @name patchIssueAssignees
* @summary 更新 issue 中的处理人。 Updates the assignees of an issue.
* @request patch:/{repo}/-/issues/{number}/assignees

----------------------------------
* @param {PatchIssueAssigneesParams} arg0 - patchIssueAssignees request params
* @param {ApiPatchIssueAssigneesForm} arg1
* @param {RequestConfig} arg2 - Other reuqest params
*/
export async function patchIssueAssignees(
  { repo, number }: PatchIssueAssigneesParams,
  patch_issue_assignees_form: ApiPatchIssueAssigneesForm,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<PatchIssueAssigneesRes, PatchIssueAssigneesError>> {
  return await fetch.request<PatchIssueAssigneesRes, PatchIssueAssigneesError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/issues/${number}/assignees`,
    _apiTag: '/{repo}/-/issues/{number}/assignees',
    method: 'patch',
    data: patch_issue_assignees_form
  });
}
