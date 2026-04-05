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
 * @Source /{repo}/-/issues/{number}/activities/latest/{id}
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { ApiIssueActivity } from '../../interfaces/api.issueactivity';
import { DieWebError } from '../../interfaces/die.weberror';

/**
 * @description listIssueActivitiesLatest request params
 */
export interface ListIssueActivitiesLatestParams {
  /**
   * @description 不带.git后缀的仓库名称。格式：`组织名称/仓库名称`
   */
  repo: string;

  /**
   * @description Issue唯一标识编号。
   */
  number: number;

  /**
   * @description Activity ID，查询此 ID 之后的动态。
   */
  id: number;
}

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description ListIssueActivitiesLatestRes Success Response Type
 */
export type ListIssueActivitiesLatestRes = ApiIssueActivity[];

/**
 * @description ListIssueActivitiesLatestError Error Response Type
 */
export type ListIssueActivitiesLatestError = DieWebError;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-issue:r
* @tags Issues
* @name listIssueActivitiesLatest
* @summary 查询某一动态之后的 Issue Activity
* @request get:/{repo}/-/issues/{number}/activities/latest/{id}

----------------------------------
* @param {ListIssueActivitiesLatestParams} arg0 - listIssueActivitiesLatest request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function listIssueActivitiesLatest(
  { repo, number, id }: ListIssueActivitiesLatestParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<ListIssueActivitiesLatestRes, ListIssueActivitiesLatestError>> {
  return await fetch.request<ListIssueActivitiesLatestRes, ListIssueActivitiesLatestError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/issues/${number}/activities/latest/${id}`,
    _apiTag: '/{repo}/-/issues/{number}/activities/latest/{id}',
    method: 'get'
  });
}
