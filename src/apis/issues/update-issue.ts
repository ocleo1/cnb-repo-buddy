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
 * @Source /{repo}/-/issues/{number}
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { ApiPatchIssueForm } from '../../interfaces/api.patchissueform';
import { ApiIssueDetail } from '../../interfaces/api.issuedetail';
import { DieWebError } from '../../interfaces/die.weberror';

/**
 * @description updateIssue request params
 */
export interface UpdateIssueParams {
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
 * @description UpdateIssueRes Success Response Type
 */
export type UpdateIssueRes = ApiIssueDetail;

/**
 * @description UpdateIssueError Error Response Type
 */
export type UpdateIssueError = DieWebError;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-issue:rw
* @tags Issues
* @name updateIssue
* @summary 更新一个 Issue。Update an issue.
* @request patch:/{repo}/-/issues/{number}

----------------------------------
* @param {UpdateIssueParams} arg0 - updateIssue request params
* @param {ApiPatchIssueForm} arg1
* @param {RequestConfig} arg2 - Other reuqest params
*/
export async function updateIssue(
  { repo, number }: UpdateIssueParams,
  patch_issue_form: ApiPatchIssueForm,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<UpdateIssueRes, UpdateIssueError>> {
  return await fetch.request<UpdateIssueRes, UpdateIssueError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/issues/${number}`,
    _apiTag: '/{repo}/-/issues/{number}',
    method: 'patch',
    data: patch_issue_form
  });
}
