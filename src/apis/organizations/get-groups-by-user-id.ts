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
 * @Source /users/{username}/groups
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { DtoOrganizationUnion } from '../../interfaces/dto.organizationunion';

/**
 * @description getGroupsByUserID request params
 */
export interface GetGroupsByUserIDParams {
  /**
   * @description UserName
   */
  username: string;

  /**
   * @description Filter organizations.
   * @default
   */
  search?: string;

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
 * @description GetGroupsByUserIDRes Success Response Type
 */
export type GetGroupsByUserIDRes = DtoOrganizationUnion;

/**
 * @description GetGroupsByUserIDError Error Response Type
 */
export type GetGroupsByUserIDError = unknown;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* account-engage:r
* @tags Organizations
* @name getGroupsByUserID
* @summary 获取指定用户拥有权限的顶层组织列表。 Get a list of top-level organizations that the specified user has permissions to access.
* @request get:/users/{username}/groups

----------------------------------
* @param {GetGroupsByUserIDParams} arg0 - getGroupsByUserID request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function getGroupsByUserID(
  { username, ...query }: GetGroupsByUserIDParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<GetGroupsByUserIDRes, GetGroupsByUserIDError>> {
  return await fetch.request<GetGroupsByUserIDRes, GetGroupsByUserIDError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/users/${username}/groups`,
    _apiTag: '/users/{username}/groups',
    method: 'get',
    params: query
  });
}
