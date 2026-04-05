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
 * @Source /{repo}/-/releases/{release_id}/assets/{asset_id}
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { ApiReleaseAsset } from '../../interfaces/api.releaseasset';
import { DieWebError } from '../../interfaces/die.weberror';

/**
 * @description getReleaseAsset request params
 */
export interface GetReleaseAssetParams {
  /**
   * @description 不带.git后缀的仓库名称。格式：`组织名称/仓库名称`
   */
  repo: string;

  /**
   * @description 版本唯一标识符。
   */
  release_id: string;

  /**
   * @description 附件唯一标识符。
   */
  asset_id: string;
}

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description GetReleaseAssetRes Success Response Type
 */
export type GetReleaseAssetRes = ApiReleaseAsset;

/**
 * @description GetReleaseAssetError Error Response Type
 */
export type GetReleaseAssetError = DieWebError;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-code:r
* @tags Releases
* @name getReleaseAsset
* @summary 查询指定的 release 附件 the specified release asset.
* @request get:/{repo}/-/releases/{release_id}/assets/{asset_id}

----------------------------------
* @param {GetReleaseAssetParams} arg0 - getReleaseAsset request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function getReleaseAsset(
  { repo, release_id, asset_id }: GetReleaseAssetParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<GetReleaseAssetRes, GetReleaseAssetError>> {
  return await fetch.request<GetReleaseAssetRes, GetReleaseAssetError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/releases/${release_id}/assets/${asset_id}`,
    _apiTag: '/{repo}/-/releases/{release_id}/assets/{asset_id}',
    method: 'get'
  });
}
