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
 * @Source /{registry}/-/settings/set_visibility
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';

/**
 * @description setRegistryVisibility request params
 */
export interface SetRegistryVisibilityParams {
  /**
   * @description 制品库路径。Registry path.
   */
  registry: string;

  /**
   * @description 可见性。Visibility
   */
  visibility: 'Private' | 'Public';
}

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description SetRegistryVisibilityRes Success Response Type
 */
export type SetRegistryVisibilityRes = unknown;

/**
 * @description SetRegistryVisibilityError Error Response Type
 */
export type SetRegistryVisibilityError = unknown;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* registry-manage:rw
* @tags Registries
* @name setRegistryVisibility
* @summary 改变制品仓库可见性。Update visibility of registry.
* @request post:/{registry}/-/settings/set_visibility

----------------------------------
* @param {SetRegistryVisibilityParams} arg0 - setRegistryVisibility request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function setRegistryVisibility(
  { registry, ...query }: SetRegistryVisibilityParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<SetRegistryVisibilityRes, SetRegistryVisibilityError>> {
  return await fetch.request<SetRegistryVisibilityRes, SetRegistryVisibilityError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${registry}/-/settings/set_visibility`,
    _apiTag: '/{registry}/-/settings/set_visibility',
    method: 'post',
    params: query
  });
}
