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
 * @Source /{repo}/-/issues/{number}/activities
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { ApiIssueActivity } from '../../interfaces/api.issueactivity';
import { DieWebError } from '../../interfaces/die.weberror';

/**
 * @description listIssueActivities request params
 */
export interface ListIssueActivitiesParams {
  /**
   * @description 不带.git后缀的仓库名称。格式：`组织名称/仓库名称`
   */
  repo: string;

  /**
   * @description Issue唯一标识编号。
   */
  number: number;

  /**
   * @description 分页页码。
   * @default 1
   */
  page?: number;

  /**
   * @description 分页页大小。
   * @default 10
   */
  page_size?: number;
}

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description ListIssueActivitiesRes Success Response Type
 */
export type ListIssueActivitiesRes = ApiIssueActivity[];

/**
 * @description ListIssueActivitiesError Error Response Type
 */
export type ListIssueActivitiesError = DieWebError;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-issue:r
* @tags Issues
* @name listIssueActivities
* @summary 查询指定 Issue 的 Timeline Activity
* @request get:/{repo}/-/issues/{number}/activities

----------------------------------
* @param {ListIssueActivitiesParams} arg0 - listIssueActivities request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function listIssueActivities(
  { repo, number, ...query }: ListIssueActivitiesParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<ListIssueActivitiesRes, ListIssueActivitiesError>> {
  return await fetch.request<ListIssueActivitiesRes, ListIssueActivitiesError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/issues/${number}/activities`,
    _apiTag: '/{repo}/-/issues/{number}/activities',
    method: 'get',
    params: query
  });
}
