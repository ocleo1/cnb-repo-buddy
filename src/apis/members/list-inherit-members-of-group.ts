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
 * @Source /{group}/-/inherit-members
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { DtoListInheritMembers } from '../../interfaces/dto.listinheritmembers';

/**
 * @description listInheritMembersOfGroup request params
 */
export interface ListInheritMembersOfGroupParams {
  /**
   * @description slug
   */
  group: string;

  /**
   * @description 过滤成员。Filter by member
   * @default
   */
  search?: string;

  /**
   * @description Role
   */
  role?: 'Guest' | 'Reporter' | 'Developer' | 'Master' | 'Owner';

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
 * @description ListInheritMembersOfGroupRes Success Response Type
 */
export type ListInheritMembersOfGroupRes = DtoListInheritMembers[];

/**
 * @description ListInheritMembersOfGroupError Error Response Type
 */
export type ListInheritMembersOfGroupError = unknown;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* group-manage:r
* @tags Members
* @name listInheritMembersOfGroup
* @summary 获取指定组织的继承成员。List inherited members within specified organization
* @request get:/{group}/-/inherit-members

----------------------------------
* @param {ListInheritMembersOfGroupParams} arg0 - listInheritMembersOfGroup request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function listInheritMembersOfGroup(
  { group, ...query }: ListInheritMembersOfGroupParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<ListInheritMembersOfGroupRes, ListInheritMembersOfGroupError>> {
  return await fetch.request<ListInheritMembersOfGroupRes, ListInheritMembersOfGroupError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${group}/-/inherit-members`,
    _apiTag: '/{group}/-/inherit-members',
    method: 'get',
    params: query
  });
}
