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
 * @Source /users/{username}/activities
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { DtoActivityDate } from '../../interfaces/dto.activitydate';

/**
 * @description getUserActivitiesByDate request params
 */
export interface GetUserActivitiesByDateParams {
  /**
   * @description UserName
   */
  username: string;

  /**
   * @description 查询日期，格式 yyyyMM，或者 yyyyMMdd
   */
  date?: string;
}

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description GetUserActivitiesByDateRes Success Response Type
 */
export type GetUserActivitiesByDateRes = DtoActivityDate;

/**
 * @description GetUserActivitiesByDateError Error Response Type
 */
export type GetUserActivitiesByDateError = unknown;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* account-engage:r
* @tags Activities
* @name getUserActivitiesByDate
* @summary 获取个人动态活跃详情汇总。Get user activities by date.
* @request get:/users/{username}/activities

----------------------------------
* @param {GetUserActivitiesByDateParams} arg0 - getUserActivitiesByDate request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function getUserActivitiesByDate(
  { username, ...query }: GetUserActivitiesByDateParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<GetUserActivitiesByDateRes, GetUserActivitiesByDateError>> {
  return await fetch.request<GetUserActivitiesByDateRes, GetUserActivitiesByDateError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/users/${username}/activities`,
    _apiTag: '/users/{username}/activities',
    method: 'get',
    params: query
  });
}
