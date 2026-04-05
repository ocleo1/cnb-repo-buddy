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
 * @Source /{slug}/-/packages/{type}/{name}/-/tag/{tag}
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';

/**
 * @description deletePackageTag request params
 */
export interface DeletePackageTagParams {
  /**
   * @description Slug
   */
  slug: string;

  /**
   * @description Type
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
   * @description Name
   */
  name: string;

  /**
   * @description Tag
   */
  tag: string;
}

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description DeletePackageTagRes Success Response Type
 */
export type DeletePackageTagRes = unknown;

/**
 * @description DeletePackageTagError Error Response Type
 */
export type DeletePackageTagError = unknown;

/**
* @description 制品详情页-版本详情-删除标签
* 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* registry-package-delete:rw
* @tags Registries
* @name deletePackageTag
* @summary 删除制品标签。 Delete the specific tag under specific package
* @request delete:/{slug}/-/packages/{type}/{name}/-/tag/{tag}

----------------------------------
* @param {DeletePackageTagParams} arg0 - deletePackageTag request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function deletePackageTag(
  { slug, type, name, tag }: DeletePackageTagParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<DeletePackageTagRes, DeletePackageTagError>> {
  return await fetch.request<DeletePackageTagRes, DeletePackageTagError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${slug}/-/packages/${type}/${name}/-/tag/${tag}`,
    _apiTag: '/{slug}/-/packages/{type}/{name}/-/tag/{tag}',
    method: 'delete'
  });
}
