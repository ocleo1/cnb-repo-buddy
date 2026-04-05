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
 * @Source /user/gpg-keys
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { ApiGPGPublicKey } from '../../interfaces/api.gpgpublickey';
import { DieWebError } from '../../interfaces/die.weberror';

/**
 * @description listGPGKeys request params
 */
export interface ListGPGKeysParams {
  /**
   * @description pagination page number
   * @default 1
   */
  page?: number;

  /**
   * @description pagination page size
   * @default 10
   */
  page_size?: number;

  /**
   * @description gpg search key
   */
  keyword?: string;
}

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description ListGPGKeysRes Success Response Type
 */
export type ListGPGKeysRes = ApiGPGPublicKey;

/**
 * @description ListGPGKeysError Error Response Type
 */
export type ListGPGKeysError = DieWebError;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* account-profile:r
* @tags Users
* @name listGPGKeys
* @summary 获取用户 GPG keys 列表。List GPG Keys.
* @request get:/user/gpg-keys

----------------------------------
* @param {ListGPGKeysParams} arg0 - listGPGKeys request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function listGPGKeys(
  { ...query }: ListGPGKeysParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<ListGPGKeysRes, ListGPGKeysError>> {
  return await fetch.request<ListGPGKeysRes, ListGPGKeysError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: '/user/gpg-keys',
    _apiTag: '/user/gpg-keys',
    method: 'get',
    params: query
  });
}
