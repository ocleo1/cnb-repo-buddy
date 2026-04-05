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
 * @Source /{slug}/-/list-assets
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { DtoAssetRecords } from '../../interfaces/dto.assetrecords';

/**
 * @description listAssets request params
 */
export interface ListAssetsParams {
  /**
   * @description slug
   */
  slug: string;

  /**
   * @description 第几页，从1开始
   * @default 1
   */
  page?: number;

  /**
   * @description 每页多少条数据
   * @default 10
   */
  page_size?: number;
}

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description ListAssetsRes Success Response Type
 */
export type ListAssetsRes = DtoAssetRecords[];

/**
 * @description ListAssetsError Error Response Type
 */
export type ListAssetsError = unknown;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-manage:r
* @tags Assets
* @name listAssets
* @summary 仓库的 asset 记录列表
* @request get:/{slug}/-/list-assets

----------------------------------
* @param {ListAssetsParams} arg0 - listAssets request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function listAssets(
  { slug, ...query }: ListAssetsParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<ListAssetsRes, ListAssetsError>> {
  return await fetch.request<ListAssetsRes, ListAssetsError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${slug}/-/list-assets`,
    _apiTag: '/{slug}/-/list-assets',
    method: 'get',
    params: query
  });
}
