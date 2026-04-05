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
 * @Source /{group}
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
 * @description DeleteOrganizationRes Success Response Type
 */
export type DeleteOrganizationRes = unknown;

/**
 * @description DeleteOrganizationError Error Response Type
 */
export type DeleteOrganizationError = unknown;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* group-delete:rw
* @tags Organizations
* @name deleteOrganization
* @summary 删除指定组织。Delete the specified organization.
* @request delete:/{group}

----------------------------------
* @param {string} arg0
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function deleteOrganization(
  group: string,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<DeleteOrganizationRes, DeleteOrganizationError>> {
  return await fetch.request<DeleteOrganizationRes, DeleteOrganizationError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${group}`,
    _apiTag: '/{group}',
    method: 'delete'
  });
}
