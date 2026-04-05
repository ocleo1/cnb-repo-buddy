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
 * @Source /users/{username}
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { DtoUsersResult } from '../../interfaces/dto.usersresult';

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description GetUserInfoByNameRes Success Response Type
 */
export type GetUserInfoByNameRes = DtoUsersResult;

/**
 * @description GetUserInfoByNameError Error Response Type
 */
export type GetUserInfoByNameError = unknown;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* account-profile:r
* @tags Users
* @name getUserInfoByName
* @summary 获取指定用户的详情信息。Get detailed information for a specified user.
* @request get:/users/{username}

----------------------------------
* @param {string} arg0
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function getUserInfoByName(
  username: string,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<GetUserInfoByNameRes, GetUserInfoByNameError>> {
  return await fetch.request<GetUserInfoByNameRes, GetUserInfoByNameError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/users/${username}`,
    _apiTag: '/users/{username}',
    method: 'get'
  });
}
