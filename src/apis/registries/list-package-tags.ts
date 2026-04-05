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
 * @Source /{slug}/-/packages/{type}/{name}/-/tags
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { GitWoaComCnbMonorepoPlatformServiceApiInternalModelsArtifactoryDtoTag } from '../../interfaces/git_woa_com_cnb_monorepo_platform_service-api_internal_models_artifactory_dto.tag';

/**
 * @description listPackageTags request params
 */
export interface ListPackageTagsParams {
  /**
   * @description 资源路径。Slug.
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
   * @description 顺序。Ordering type.
   */
  ordering?: 'pull_count' | 'last_push_at';

  /**
   * @description 关键字。Key word to search tag name.
   */
  tag_name?: string;
}

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description ListPackageTagsRes Success Response Type
 */
export type ListPackageTagsRes = GitWoaComCnbMonorepoPlatformServiceApiInternalModelsArtifactoryDtoTag;

/**
 * @description ListPackageTagsError Error Response Type
 */
export type ListPackageTagsError = unknown;

/**
* @description 制品详情页-版本列表
* 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* registry-package:r
* @tags Registries
* @name listPackageTags
* @summary 查询制品标签列表。 List all tags under specific package.
* @request get:/{slug}/-/packages/{type}/{name}/-/tags

----------------------------------
* @param {ListPackageTagsParams} arg0 - listPackageTags request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function listPackageTags(
  { slug, type, name, ...query }: ListPackageTagsParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<ListPackageTagsRes, ListPackageTagsError>> {
  return await fetch.request<ListPackageTagsRes, ListPackageTagsError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${slug}/-/packages/${type}/${name}/-/tags`,
    _apiTag: '/{slug}/-/packages/{type}/{name}/-/tags',
    method: 'get',
    params: query
  });
}
