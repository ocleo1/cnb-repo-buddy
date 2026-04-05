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
 * @Source /{repo}/-/members
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { DtoUsersWithAccessLevelInSlug } from '../../interfaces/dto.userswithaccesslevelinslug';

/**
 * @description listMembersOfRepo request params
 */
export interface ListMembersOfRepoParams {
  /**
   * @description slug
   */
  repo: string;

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

  /**
   * @description Role
   */
  role?: 'Guest' | 'Reporter' | 'Developer' | 'Master' | 'Owner';

  /**
   * @description 过滤成员。Filter by member.
   * @default
   */
  search?: string;
}

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description ListMembersOfRepoRes Success Response Type
 */
export type ListMembersOfRepoRes = DtoUsersWithAccessLevelInSlug[];

/**
 * @description ListMembersOfRepoError Error Response Type
 */
export type ListMembersOfRepoError = unknown;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-manage:r
* @tags Members
* @name listMembersOfRepo
* @summary 获取指定仓库内的所有直接成员。List all direct members within specified repository.
* @request get:/{repo}/-/members

----------------------------------
* @param {ListMembersOfRepoParams} arg0 - listMembersOfRepo request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function listMembersOfRepo(
  { repo, ...query }: ListMembersOfRepoParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<ListMembersOfRepoRes, ListMembersOfRepoError>> {
  return await fetch.request<ListMembersOfRepoRes, ListMembersOfRepoError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/members`,
    _apiTag: '/{repo}/-/members',
    method: 'get',
    params: query
  });
}
