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
import { ApiUserInfo } from '../../interfaces/api.userinfo';
import { DieWebError } from '../../interfaces/die.weberror';

/**
 * @description listIssueAssignees request params
 */
export interface ListIssueAssigneesParams {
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
 * @description ListIssueAssigneesRes Success Response Type
 */
export type ListIssueAssigneesRes = ApiUserInfo[];

/**
 * @description ListIssueAssigneesError Error Response Type
 */
export type ListIssueAssigneesError = DieWebError;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-issue:r
* @tags Issues
* @name listIssueAssignees
* @summary 查询指定 issue 的处理人。 List repository issue assignees.
* @request get:/{repo}/-/issues/{number}/assignees

----------------------------------
* @param {ListIssueAssigneesParams} arg0 - listIssueAssignees request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function listIssueAssignees(
  { repo, number }: ListIssueAssigneesParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<ListIssueAssigneesRes, ListIssueAssigneesError>> {
  return await fetch.request<ListIssueAssigneesRes, ListIssueAssigneesError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/issues/${number}/assignees`,
    _apiTag: '/{repo}/-/issues/{number}/assignees',
    method: 'get'
  });
}
