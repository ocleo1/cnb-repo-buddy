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
import { DtoPackageDetail } from '../../interfaces/dto.packagedetail';

/**
 * @description getPackage request params
 */
export interface GetPackageParams {
  /**
   * @description 资源路径。Slug.
   */
  slug: string;

  /**
   * @description 制品类型。Type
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
   * @description 制品名称。Name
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
 * @description GetPackageRes Success Response Type
 */
export type GetPackageRes = DtoPackageDetail;

/**
 * @description GetPackageError Error Response Type
 */
export type GetPackageError = unknown;

/**
* @description 制品详情页
* 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* registry-package:r
* @tags Registries
* @name getPackage
* @summary 获取指定制品的详细信息。 Get the package detail.
* @request get:/{slug}/-/packages/{type}/{name}

----------------------------------
* @param {GetPackageParams} arg0 - getPackage request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function getPackage(
  { slug, type, name }: GetPackageParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<GetPackageRes, GetPackageError>> {
  return await fetch.request<GetPackageRes, GetPackageError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${slug}/-/packages/${type}/${name}`,
    _apiTag: '/{slug}/-/packages/{type}/{name}',
    method: 'get'
  });
}
