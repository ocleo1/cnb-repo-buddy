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
 * @Source /{registry}
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description DeleteRegistryRes Success Response Type
 */
export type DeleteRegistryRes = unknown;

/**
 * @description DeleteRegistryError Error Response Type
 */
export type DeleteRegistryError = unknown;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* registry-delete:rw
* @tags Registries
* @name deleteRegistry
* @summary 删除制品库。Delete the registry.
* @request delete:/{registry}

----------------------------------
* @param {string} arg0
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function deleteRegistry(
  registry: string,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<DeleteRegistryRes, DeleteRegistryError>> {
  return await fetch.request<DeleteRegistryRes, DeleteRegistryError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${registry}`,
    _apiTag: '/{registry}',
    method: 'delete'
  });
}
