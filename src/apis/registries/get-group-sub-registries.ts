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
 * @Source /{slug}/-/registries
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { DtoRegistry4User } from '../../interfaces/dto.registry4user';

/**
 * @description getGroupSubRegistries request params
 */
export interface GetGroupSubRegistriesParams {
  /**
   * @description 组织 slug
   */
  slug: string;

  /**
   * @description 页码
   * @default 1
   */
  page?: number;

  /**
   * @description 每页数量
   * @default 10
   */
  page_size?: number;

  /**
   * @description 制品仓库类型
   */
  registry_type?: 'npm' | 'maven' | 'ohpm';

  /**
   * @description 制品仓库可见性类型
   */
  filter_type?: 'private' | 'public';

  /**
   * @description 排序类型，默认created_at
   */
  order_by?: 'created_at' | 'name';

  /**
   * @description 排序顺序
   * @default false
   */
  desc?: boolean;

  /**
   * @description 查全部/查询直接属于当前组织的仓库/查询子组织的制品仓库
   */
  descendant?: 'all' | 'sub' | 'grand';

  /**
   * @description 搜索关键字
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
 * @description GetGroupSubRegistriesRes Success Response Type
 */
export type GetGroupSubRegistriesRes = DtoRegistry4User[];

/**
 * @description GetGroupSubRegistriesError Error Response Type
 */
export type GetGroupSubRegistriesError = unknown;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* group-resource:r
* @tags Registries
* @name getGroupSubRegistries
* @summary 查询组织下面用户有权限查看到的制品仓库。Query all registries that the user has permission to see under specific organization.
* @request get:/{slug}/-/registries

----------------------------------
* @param {GetGroupSubRegistriesParams} arg0 - getGroupSubRegistries request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function getGroupSubRegistries(
  { slug, ...query }: GetGroupSubRegistriesParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<GetGroupSubRegistriesRes, GetGroupSubRegistriesError>> {
  return await fetch.request<GetGroupSubRegistriesRes, GetGroupSubRegistriesError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${slug}/-/registries`,
    _apiTag: '/{slug}/-/registries',
    method: 'get',
    params: query
  });
}
