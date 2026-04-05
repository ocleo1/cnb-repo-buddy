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
 * @Source /{group}/-/members
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { DtoUsersWithAccessLevelInSlug } from '../../interfaces/dto.userswithaccesslevelinslug';

/**
 * @description listMembersOfGroup request params
 */
export interface ListMembersOfGroupParams {
  /**
   * @description slug
   */
  group: string;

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
 * @description ListMembersOfGroupRes Success Response Type
 */
export type ListMembersOfGroupRes = DtoUsersWithAccessLevelInSlug[];

/**
 * @description ListMembersOfGroupError Error Response Type
 */
export type ListMembersOfGroupError = unknown;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* group-manage:r
* @tags Members
* @name listMembersOfGroup
* @summary 获取指定组织内的所有直接成员。List all direct members within specified organization.
* @request get:/{group}/-/members

----------------------------------
* @param {ListMembersOfGroupParams} arg0 - listMembersOfGroup request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function listMembersOfGroup(
  { group, ...query }: ListMembersOfGroupParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<ListMembersOfGroupRes, ListMembersOfGroupError>> {
  return await fetch.request<ListMembersOfGroupRes, ListMembersOfGroupError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${group}/-/members`,
    _apiTag: '/{group}/-/members',
    method: 'get',
    params: query
  });
}
