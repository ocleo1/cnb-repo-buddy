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
 * @Source /user/groups
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { DtoOrganizationAccess } from '../../interfaces/dto.organizationaccess';

/**
 * @description listTopGroups request params
 */
export interface ListTopGroupsParams {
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
   * @description Filter by organizations.
   * @default
   */
  search?: string;

  /**
   * @description Filter by role.
   */
  role?: 'Guest' | 'Reporter' | 'Developer' | 'Master' | 'Owner';
}

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description ListTopGroupsRes Success Response Type
 */
export type ListTopGroupsRes = DtoOrganizationAccess[];

/**
 * @description ListTopGroupsError Error Response Type
 */
export type ListTopGroupsError = unknown;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* account-engage:r
* @tags Organizations
* @name listTopGroups
* @summary 获取当前用户拥有权限的顶层组织列表。Get top-level organizations list that the current user has access to.
* @request get:/user/groups

----------------------------------
* @param {ListTopGroupsParams} arg0 - listTopGroups request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function listTopGroups(
  { ...query }: ListTopGroupsParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<ListTopGroupsRes, ListTopGroupsError>> {
  return await fetch.request<ListTopGroupsRes, ListTopGroupsError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: '/user/groups',
    _apiTag: '/user/groups',
    method: 'get',
    params: query
  });
}
