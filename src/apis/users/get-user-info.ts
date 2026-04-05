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
 * @Source /user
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
 * @description GetUserInfoRes Success Response Type
 */
export type GetUserInfoRes = DtoUsersResult;

/**
 * @description GetUserInfoError Error Response Type
 */
export type GetUserInfoError = unknown;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* account-profile:r
* @tags Users
* @name getUserInfo
* @summary 获取指定用户的详情信息。Get detailed information for a specified user.
* @request get:/user

----------------------------------
* @param {RequestConfig} arg0 - Other reuqest params
*/
export async function getUserInfo({ req, options, ...axiosConfig }: RequestConfig = {}): Promise<
  CnbRequestResult<GetUserInfoRes, GetUserInfoError>
> {
  return await fetch.request<GetUserInfoRes, GetUserInfoError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: '/user',
    _apiTag: '/user',
    method: 'get'
  });
}
