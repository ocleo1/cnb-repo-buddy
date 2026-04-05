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
 * @Source /{repo}/-/issues/{number}/assignees/{assignee}
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { DieWebError } from '../../interfaces/die.weberror';

/**
 * @description canUserBeAssignedToIssue request params
 */
export interface CanUserBeAssignedToIssueParams {
  /**
   * @description 不带.git后缀的仓库名称。格式：`组织名称/仓库名称`
   */
  repo: string;

  /**
   * @description Issue唯一标识编号。
   */
  number: string;

  /**
   * @description Issue处理人用户名。
   */
  assignee: string;
}

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description CanUserBeAssignedToIssueRes Success Response Type
 */
export type CanUserBeAssignedToIssueRes = unknown;

/**
 * @description CanUserBeAssignedToIssueError Error Response Type
 */
export type CanUserBeAssignedToIssueError = DieWebError;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-issue:r
* @tags Issues
* @name canUserBeAssignedToIssue
* @summary 检查用户是否可以被添加到 issue 的处理人中。 Checks if a user can be assigned to an issue.
* @request get:/{repo}/-/issues/{number}/assignees/{assignee}

----------------------------------
* @param {CanUserBeAssignedToIssueParams} arg0 - canUserBeAssignedToIssue request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function canUserBeAssignedToIssue(
  { repo, number, assignee }: CanUserBeAssignedToIssueParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<CanUserBeAssignedToIssueRes, CanUserBeAssignedToIssueError>> {
  return await fetch.request<CanUserBeAssignedToIssueRes, CanUserBeAssignedToIssueError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/issues/${number}/assignees/${assignee}`,
    _apiTag: '/{repo}/-/issues/{number}/assignees/{assignee}',
    method: 'get'
  });
}
