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
 * @Source /users/{username}/followers
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { DtoUserFollowResult } from '../../interfaces/dto.userfollowresult';

/**
 * @description getFollowersByUserID request params
 */
export interface GetFollowersByUserIDParams {
  /**
   * @description Username
   */
  username: string;

  /**
   * @description Pagination page number
   * @default 1
   */
  page?: number;

  /**
   * @description Pagination page size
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
 * @description GetFollowersByUserIDRes Success Response Type
 */
export type GetFollowersByUserIDRes = DtoUserFollowResult[];

/**
 * @description GetFollowersByUserIDError Error Response Type
 */
export type GetFollowersByUserIDError = unknown;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* account-engage:r
* @tags Followers
* @name getFollowersByUserID
* @summary 获取指定用户的粉丝列表。Get the followers list of specified user.
* @request get:/users/{username}/followers

----------------------------------
* @param {GetFollowersByUserIDParams} arg0 - getFollowersByUserID request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function getFollowersByUserID(
  { username, ...query }: GetFollowersByUserIDParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<GetFollowersByUserIDRes, GetFollowersByUserIDError>> {
  return await fetch.request<GetFollowersByUserIDRes, GetFollowersByUserIDError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/users/${username}/followers`,
    _apiTag: '/users/{username}/followers',
    method: 'get',
    params: query
  });
}
