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
 * @Source /{repo}/-/inherit-members
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { DtoListInheritMembers } from '../../interfaces/dto.listinheritmembers';

/**
 * @description listInheritMembersOfRepo request params
 */
export interface ListInheritMembersOfRepoParams {
  /**
   * @description slug
   */
  repo: string;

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
 * @description ListInheritMembersOfRepoRes Success Response Type
 */
export type ListInheritMembersOfRepoRes = DtoListInheritMembers[];

/**
 * @description ListInheritMembersOfRepoError Error Response Type
 */
export type ListInheritMembersOfRepoError = unknown;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-manage:r
* @tags Members
* @name listInheritMembersOfRepo
* @summary 获取指定仓库内的继承成员。List inherited members within specified repository。
* @request get:/{repo}/-/inherit-members

----------------------------------
* @param {ListInheritMembersOfRepoParams} arg0 - listInheritMembersOfRepo request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function listInheritMembersOfRepo(
  { repo, ...query }: ListInheritMembersOfRepoParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<ListInheritMembersOfRepoRes, ListInheritMembersOfRepoError>> {
  return await fetch.request<ListInheritMembersOfRepoRes, ListInheritMembersOfRepoError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/inherit-members`,
    _apiTag: '/{repo}/-/inherit-members',
    method: 'get',
    params: query
  });
}
