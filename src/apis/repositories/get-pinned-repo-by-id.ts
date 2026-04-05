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
 * @Source /users/{username}/pinned-repos
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { DtoRepos4User } from '../../interfaces/dto.repos4user';

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description GetPinnedRepoByIDRes Success Response Type
 */
export type GetPinnedRepoByIDRes = DtoRepos4User[];

/**
 * @description GetPinnedRepoByIDError Error Response Type
 */
export type GetPinnedRepoByIDError = unknown;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* account-engage:r
* @tags Repositories
* @name getPinnedRepoByID
* @summary 获取指定用户的用户仓库墙。 Get a list of repositories that the specified user has pinned.
* @request get:/users/{username}/pinned-repos

----------------------------------
* @param {string} arg0
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function getPinnedRepoByID(
  username: string,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<GetPinnedRepoByIDRes, GetPinnedRepoByIDError>> {
  return await fetch.request<GetPinnedRepoByIDRes, GetPinnedRepoByIDError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/users/${username}/pinned-repos`,
    _apiTag: '/users/{username}/pinned-repos',
    method: 'get'
  });
}
