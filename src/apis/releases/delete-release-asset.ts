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
import { DieWebError } from '../../interfaces/die.weberror';

/**
 * @description deleteReleaseAsset request params
 */
export interface DeleteReleaseAssetParams {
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
 * @description DeleteReleaseAssetRes Success Response Type
 */
export type DeleteReleaseAssetRes = unknown;

/**
 * @description DeleteReleaseAssetError Error Response Type
 */
export type DeleteReleaseAssetError = DieWebError;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-code:rw
* @tags Releases
* @name deleteReleaseAsset
* @summary 删除指定的 release 附件 the specified release asset.
* @request delete:/{repo}/-/releases/{release_id}/assets/{asset_id}

----------------------------------
* @param {DeleteReleaseAssetParams} arg0 - deleteReleaseAsset request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function deleteReleaseAsset(
  { repo, release_id, asset_id }: DeleteReleaseAssetParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<DeleteReleaseAssetRes, DeleteReleaseAssetError>> {
  return await fetch.request<DeleteReleaseAssetRes, DeleteReleaseAssetError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/releases/${release_id}/assets/${asset_id}`,
    _apiTag: '/{repo}/-/releases/{release_id}/assets/{asset_id}',
    method: 'delete'
  });
}
