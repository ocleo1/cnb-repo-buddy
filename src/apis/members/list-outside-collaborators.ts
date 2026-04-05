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
 * @Source /{slug}/-/outside-collaborators
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { DtoOutsideCollaboratorInRepo } from '../../interfaces/dto.outsidecollaboratorinrepo';

/**
 * @description listOutsideCollaborators request params
 */
export interface ListOutsideCollaboratorsParams {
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
  role?: 'Guest' | 'Reporter' | 'Developer' | 'Master';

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
 * @description ListOutsideCollaboratorsRes Success Response Type
 */
export type ListOutsideCollaboratorsRes = DtoOutsideCollaboratorInRepo[];

/**
 * @description ListOutsideCollaboratorsError Error Response Type
 */
export type ListOutsideCollaboratorsError = unknown;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-manage:r
* @tags Members,Collaborators
* @name listOutsideCollaborators
* @summary 获取指定仓库内的外部贡献者。List external contributors in specified repository.
* @request get:/{slug}/-/outside-collaborators

----------------------------------
* @param {ListOutsideCollaboratorsParams} arg0 - listOutsideCollaborators request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function listOutsideCollaborators(
  { slug, ...query }: ListOutsideCollaboratorsParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<ListOutsideCollaboratorsRes, ListOutsideCollaboratorsError>> {
  return await fetch.request<ListOutsideCollaboratorsRes, ListOutsideCollaboratorsError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${slug}/-/outside-collaborators`,
    _apiTag: '/{slug}/-/outside-collaborators',
    method: 'get',
    params: query
  });
}
