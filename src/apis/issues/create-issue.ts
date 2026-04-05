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
 * @Source /{repo}/-/issues
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { ApiPostIssueForm } from '../../interfaces/api.postissueform';
import { ApiIssueDetail } from '../../interfaces/api.issuedetail';
import { DieWebError } from '../../interfaces/die.weberror';

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description CreateIssueRes Success Response Type
 */
export type CreateIssueRes = ApiIssueDetail;

/**
 * @description CreateIssueError Error Response Type
 */
export type CreateIssueError = DieWebError;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-issue:rw
* @tags Issues
* @name createIssue
* @summary 创建一个 Issue。Create an issue.
* @request post:/{repo}/-/issues

----------------------------------
* @param {string} arg0
* @param {ApiPostIssueForm} arg1
* @param {RequestConfig} arg2 - Other reuqest params
*/
export async function createIssue(
  repo: string,
  post_issue_form: ApiPostIssueForm,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<CreateIssueRes, CreateIssueError>> {
  return await fetch.request<CreateIssueRes, CreateIssueError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/issues`,
    _apiTag: '/{repo}/-/issues',
    method: 'post',
    data: post_issue_form
  });
}
