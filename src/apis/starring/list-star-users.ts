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
 * @Source /{slug}/-/stars
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { DtoRepoStarUsers } from '../../interfaces/dto.repostarusers';

/**
 * @description listStarUsers request params
 */
export interface ListStarUsersParams {
  /**
   * @description slug
   */
  slug: string;

  /**
   * @description Filter type
   */
  filter_type: 'all' | 'followed';

  /**
   * @description page
   * @default 1
   */
  page?: number;

  /**
   * @description page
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
 * @description ListStarUsersRes Success Response Type
 */
export type ListStarUsersRes = DtoRepoStarUsers;

/**
 * @description ListStarUsersError Error Response Type
 */
export type ListStarUsersError = unknown;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-basic-info:r
* @tags Starring
* @name listStarUsers
* @summary 获取指定仓库的star用户列表。Get the list of users who starred the specified repository.
* @request get:/{slug}/-/stars

----------------------------------
* @param {ListStarUsersParams} arg0 - listStarUsers request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function listStarUsers(
  { slug, ...query }: ListStarUsersParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<ListStarUsersRes, ListStarUsersError>> {
  return await fetch.request<ListStarUsersRes, ListStarUsersError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${slug}/-/stars`,
    _apiTag: '/{slug}/-/stars',
    method: 'get',
    params: query
  });
}
