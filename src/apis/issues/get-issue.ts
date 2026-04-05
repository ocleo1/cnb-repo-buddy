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
import { ApiIssueDetail } from '../../interfaces/api.issuedetail';
import { DieWebError } from '../../interfaces/die.weberror';

/**
 * @description getIssue request params
 */
export interface GetIssueParams {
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
 * @description GetIssueRes Success Response Type
 */
export type GetIssueRes = ApiIssueDetail;

/**
 * @description GetIssueError Error Response Type
 */
export type GetIssueError = DieWebError;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-issue:r
* @tags Issues
* @name getIssue
* @summary 查询指定的 Issues。Get an issue.
* @request get:/{repo}/-/issues/{number}

----------------------------------
* @param {GetIssueParams} arg0 - getIssue request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function getIssue(
  { repo, number }: GetIssueParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<GetIssueRes, GetIssueError>> {
  return await fetch.request<GetIssueRes, GetIssueError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/issues/${number}`,
    _apiTag: '/{repo}/-/issues/{number}',
    method: 'get'
  });
}
