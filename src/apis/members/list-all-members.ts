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
 * @Source /{slug}/-/list-members
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { DtoUsersWithAccessLevelInSlug } from '../../interfaces/dto.userswithaccesslevelinslug';

/**
 * @description listAllMembers request params
 */
export interface ListAllMembersParams {
  /**
   * @description slug
   */
  slug: string;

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
   * @description 过滤成员。Filter by member
   * @default
   */
  search?: string;

  /**
   * @description 精准匹配用户名,多个用户名用逗号间隔。Exact username matching, multiple usernames separated by commas.
   * @default
   */
  names?: string;

  /**
   * @description Order field
   * @default created_at
   */
  order_by?: 'created_at' | 'stars' | 'follower';

  /**
   * @description Ordering
   * @default false
   */
  desc?: boolean;
}

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description ListAllMembersRes Success Response Type
 */
export type ListAllMembersRes = DtoUsersWithAccessLevelInSlug[];

/**
 * @description ListAllMembersError Error Response Type
 */
export type ListAllMembersError = unknown;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-manage:r
* @tags Members
* @name listAllMembers
* @summary 获取指定仓库内的有效成员列表，包含继承成员。List active members in specified repository including inherited members.
* @request get:/{slug}/-/list-members

----------------------------------
* @param {ListAllMembersParams} arg0 - listAllMembers request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function listAllMembers(
  { slug, ...query }: ListAllMembersParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<ListAllMembersRes, ListAllMembersError>> {
  return await fetch.request<ListAllMembersRes, ListAllMembersError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${slug}/-/list-members`,
    _apiTag: '/{slug}/-/list-members',
    method: 'get',
    params: query
  });
}
