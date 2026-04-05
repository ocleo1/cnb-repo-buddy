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
 * @Source /{slug}/-/packages
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { DtoPackage } from '../../interfaces/dto.package';
import { DieWebError } from '../../interfaces/die.weberror';

/**
 * @description listPackages request params
 */
export interface ListPackagesParams {
  /**
   * @description 资源路径。Slug.
   */
  slug: string;

  /**
   * @description 制品类型。Type.
   */
  type:
    | 'all'
    | 'docker'
    | 'helm'
    | 'dockermodel'
    | 'maven'
    | 'npm'
    | 'ohpm'
    | 'pypi'
    | 'nuget'
    | 'composer'
    | 'conan'
    | 'cargo';

  /**
   * @description 页码。Pagination page number.
   * @default 1
   */
  page?: number;

  /**
   * @description 页数。Pagination page size.
   * @default 10
   */
  page_size?: number;

  /**
   * @description 顺序类型。Ordering type.
   */
  ordering?: 'pull_count' | 'last_push_at' | 'name_ascend' | 'name_descend';

  /**
   * @description 关键字。Key word to search package name.
   */
  name?: string;
}

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description ListPackagesRes Success Response Type
 */
export type ListPackagesRes = DtoPackage[];

/**
 * @description ListPackagesError Error Response Type
 */
export type ListPackagesError = DieWebError;

/**
* @description 制品首页
* 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* registry-package:r
* @tags Registries
* @name listPackages
* @summary 查询制品列表。 List all packages.
* @request get:/{slug}/-/packages

----------------------------------
* @param {ListPackagesParams} arg0 - listPackages request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function listPackages(
  { slug, ...query }: ListPackagesParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<ListPackagesRes, ListPackagesError>> {
  return await fetch.request<ListPackagesRes, ListPackagesError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${slug}/-/packages`,
    _apiTag: '/{slug}/-/packages',
    method: 'get',
    params: query
  });
}
