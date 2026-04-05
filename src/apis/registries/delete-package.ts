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
 * @Source /{slug}/-/packages/{type}/{name}
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';

/**
 * @description deletePackage request params
 */
export interface DeletePackageParams {
  /**
   * @description 资源路径。 Slug.
   */
  slug: string;

  /**
   * @description 制品类型。Type.
   */
  type:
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
   * @description 制品名称。Package name.
   */
  name: string;
}

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description DeletePackageRes Success Response Type
 */
export type DeletePackageRes = unknown;

/**
 * @description DeletePackageError Error Response Type
 */
export type DeletePackageError = unknown;

/**
* @description 制品详情页-删除制品
* 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* registry-package-delete:rw
* @tags Registries
* @name deletePackage
* @summary 删除制品。 Delete the specific package.
* @request delete:/{slug}/-/packages/{type}/{name}

----------------------------------
* @param {DeletePackageParams} arg0 - deletePackage request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function deletePackage(
  { slug, type, name }: DeletePackageParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<DeletePackageRes, DeletePackageError>> {
  return await fetch.request<DeletePackageRes, DeletePackageError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${slug}/-/packages/${type}/${name}`,
    _apiTag: '/{slug}/-/packages/{type}/{name}',
    method: 'delete'
  });
}
