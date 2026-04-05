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
 * @Source /{repo}/-/assets/{assetID}
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { DieWebError } from '../../interfaces/die.weberror';

/**
 * @description deleteAsset request params
 */
export interface DeleteAssetParams {
  /**
   * @description repo
   */
  repo: string;

  /**
   * @description asset id
   */
  assetID: number;
}

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description DeleteAssetRes Success Response Type
 */
export type DeleteAssetRes = unknown;

/**
 * @description DeleteAssetError Error Response Type
 */
export type DeleteAssetError = DieWebError;

/**
* @description 通过 asset 记录 id 删除一个 asset，release和commit附件不能通过该接口删除
* 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-manage:rw
* @tags Assets
* @name deleteAsset
* @summary 通过 asset 记录 id 删除一个 asset
* @request delete:/{repo}/-/assets/{assetID}

----------------------------------
* @param {DeleteAssetParams} arg0 - deleteAsset request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function deleteAsset(
  { repo, assetID }: DeleteAssetParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<DeleteAssetRes, DeleteAssetError>> {
  return await fetch.request<DeleteAssetRes, DeleteAssetError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/assets/${assetID}`,
    _apiTag: '/{repo}/-/assets/{assetID}',
    method: 'delete'
  });
}
