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
 * @Source /{slug}/-/sub-groups
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { DtoOrganizationUnion } from '../../interfaces/dto.organizationunion';

/**
 * @description listSubgroups request params
 */
export interface ListSubgroupsParams {
  /**
   * @description Slug
   */
  slug: string;

  /**
   * @description Filter organization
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
 * @description ListSubgroupsRes Success Response Type
 */
export type ListSubgroupsRes = DtoOrganizationUnion[];

/**
 * @description ListSubgroupsError Error Response Type
 */
export type ListSubgroupsError = unknown;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* group-resource:r
* @tags Organizations
* @name listSubgroups
* @summary 获取指定组织下的子组织列表。Get the list of sub-organizations under the specified organization.
* @request get:/{slug}/-/sub-groups

----------------------------------
* @param {ListSubgroupsParams} arg0 - listSubgroups request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function listSubgroups(
  { slug, ...query }: ListSubgroupsParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<ListSubgroupsRes, ListSubgroupsError>> {
  return await fetch.request<ListSubgroupsRes, ListSubgroupsError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${slug}/-/sub-groups`,
    _apiTag: '/{slug}/-/sub-groups',
    method: 'get',
    params: query
  });
}
