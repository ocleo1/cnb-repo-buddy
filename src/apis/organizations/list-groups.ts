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
 * @Source /user/groups/{slug}
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { DtoOrganizationAccess } from '../../interfaces/dto.organizationaccess';

/**
 * @description listGroups request params
 */
export interface ListGroupsParams {
  /**
   * @description Group slug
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
   * @description access level
   */
  access?: number;
}

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description ListGroupsRes Success Response Type
 */
export type ListGroupsRes = DtoOrganizationAccess[];

/**
 * @description ListGroupsError Error Response Type
 */
export type ListGroupsError = unknown;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* account-engage:r
* @tags Organizations
* @name listGroups
* @summary 查询当前用户在指定组织下拥有指定权限的子组织列表。Get the list of sub-organizations that the current user has access to in the specified organization.
* @request get:/user/groups/{slug}

----------------------------------
* @param {ListGroupsParams} arg0 - listGroups request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function listGroups(
  { slug, ...query }: ListGroupsParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<ListGroupsRes, ListGroupsError>> {
  return await fetch.request<ListGroupsRes, ListGroupsError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/user/groups/${slug}`,
    _apiTag: '/user/groups/{slug}',
    method: 'get',
    params: query
  });
}
