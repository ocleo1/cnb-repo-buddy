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
 * @Source /users/{username}/repo-activities/{activityType}
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';

/**
 * @description getUserRepoActivityDetails request params
 */
export interface GetUserRepoActivityDetailsParams {
  /**
   * @description UserName
   */
  username: string;

  /**
   * @description activity type
   */
  activityType: 'issue' | 'pull_request' | 'code_review';

  /**
   * @description 仓库路径
   */
  slug: string;

  /**
   * @description 查询日期，格式 yyyyMM，或者 yyyyMMdd
   */
  date: string;
}

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description GetUserRepoActivityDetailsRes Success Response Type
 */
export type GetUserRepoActivityDetailsRes = any[];

/**
 * @description GetUserRepoActivityDetailsError Error Response Type
 */
export type GetUserRepoActivityDetailsError = unknown;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* account-engage:r
* @tags Activities
* @name getUserRepoActivityDetails
* @summary 个人仓库动态详情列表。List of personal repository activity details.
* @request get:/users/{username}/repo-activities/{activityType}

----------------------------------
* @param {GetUserRepoActivityDetailsParams} arg0 - getUserRepoActivityDetails request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function getUserRepoActivityDetails(
  { username, activityType, ...query }: GetUserRepoActivityDetailsParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<GetUserRepoActivityDetailsRes, GetUserRepoActivityDetailsError>> {
  return await fetch.request<GetUserRepoActivityDetailsRes, GetUserRepoActivityDetailsError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/users/${username}/repo-activities/${activityType}`,
    _apiTag: '/users/{username}/repo-activities/{activityType}',
    method: 'get',
    params: query
  });
}
