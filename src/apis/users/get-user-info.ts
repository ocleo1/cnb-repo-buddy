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
import fetch, { baseURL } from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { DtoUsersResult } from '../../interfaces/dto.usersresult';
import { parseResponse } from '@/helpers/responseParser';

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

/**
 * @description 使用 Tauri fetch 获取当前用户信息
 * @param headers - Request headers (should include Authorization)
 * @returns Promise with user information data
 */
export async function getUserInfoWithFetch(
  headers: Record<string, string> = {}
): Promise<CnbRequestResult<GetUserInfoRes, GetUserInfoError>> {
  // Import Tauri's fetch dynamically and keep native-fetch-compatible typing
  const tauriHttp: typeof import('@tauri-apps/plugin-http') = await import('@tauri-apps/plugin-http');

  const response: Response = await tauriHttp.fetch(`${baseURL}/user`, {
    method: 'GET',
    headers
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch user info: ${response.status} ${response.statusText}`);
  }

  return parseResponse<GetUserInfoRes, GetUserInfoError>(response);
}
