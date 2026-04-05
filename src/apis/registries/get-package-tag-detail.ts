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
import { DtoTagDetail } from '../../interfaces/dto.tagdetail';

/**
 * @description getPackageTagDetail request params
 */
export interface GetPackageTagDetailParams {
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

  /**
   * @description 摘要
   */
  sha256?: string;

  /**
   * @description 架构，docker制品必需，例: linux/amd64/v3。required for docker artifacts
   */
  arch?: string;
}

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description GetPackageTagDetailRes Success Response Type
 */
export type GetPackageTagDetailRes = DtoTagDetail;

/**
 * @description GetPackageTagDetailError Error Response Type
 */
export type GetPackageTagDetailError = unknown;

/**
* @description 制品详情页-版本详情
* 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* registry-package:r
* @tags Registries
* @name getPackageTagDetail
* @summary 获取制品标签详情。 Get the specific tag under specific package.
* @request get:/{slug}/-/packages/{type}/{name}/-/tag/{tag}

----------------------------------
* @param {GetPackageTagDetailParams} arg0 - getPackageTagDetail request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function getPackageTagDetail(
  { slug, type, name, tag, ...query }: GetPackageTagDetailParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<GetPackageTagDetailRes, GetPackageTagDetailError>> {
  return await fetch.request<GetPackageTagDetailRes, GetPackageTagDetailError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${slug}/-/packages/${type}/${name}/-/tag/${tag}`,
    _apiTag: '/{slug}/-/packages/{type}/{name}/-/tag/{tag}',
    method: 'get',
    params: query
  });
}
