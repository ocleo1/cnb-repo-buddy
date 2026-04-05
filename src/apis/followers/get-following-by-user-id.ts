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
 * @Source /users/{username}/following
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { DtoUserFollowResult } from '../../interfaces/dto.userfollowresult';

/**
 * @description getFollowingByUserID request params
 */
export interface GetFollowingByUserIDParams {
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
 * @description GetFollowingByUserIDRes Success Response Type
 */
export type GetFollowingByUserIDRes = DtoUserFollowResult[];

/**
 * @description GetFollowingByUserIDError Error Response Type
 */
export type GetFollowingByUserIDError = unknown;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* account-engage:r
* @tags Followers
* @name getFollowingByUserID
* @summary 获取指定用户的关注人列表。Get the list of users that the specified user is following.
* @request get:/users/{username}/following

----------------------------------
* @param {GetFollowingByUserIDParams} arg0 - getFollowingByUserID request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function getFollowingByUserID(
  { username, ...query }: GetFollowingByUserIDParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<GetFollowingByUserIDRes, GetFollowingByUserIDError>> {
  return await fetch.request<GetFollowingByUserIDRes, GetFollowingByUserIDError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/users/${username}/following`,
    _apiTag: '/users/{username}/following',
    method: 'get',
    params: query
  });
}
