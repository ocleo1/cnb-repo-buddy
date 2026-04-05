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
 * @Source /{repo}/-/top-activity-users
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { DtoUsersResult } from '../../interfaces/dto.usersresult';

/**
 * @description topContributors request params
 */
export interface TopContributorsParams {
  /**
   * @description repo
   */
  repo: string;

  /**
   * @description 返回的用户个数
   * @default 5
   */
  top?: number;
}

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description TopContributorsRes Success Response Type
 */
export type TopContributorsRes = DtoUsersResult[];

/**
 * @description TopContributorsError Error Response Type
 */
export type TopContributorsError = unknown;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-base-info:r
* @tags Activities
* @name topContributors
* @summary 获取仓库 top 活跃用户。List the top active users
* @request get:/{repo}/-/top-activity-users

----------------------------------
* @param {TopContributorsParams} arg0 - topContributors request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function topContributors(
  { repo, ...query }: TopContributorsParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<TopContributorsRes, TopContributorsError>> {
  return await fetch.request<TopContributorsRes, TopContributorsError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/top-activity-users`,
    _apiTag: '/{repo}/-/top-activity-users',
    method: 'get',
    params: query
  });
}
