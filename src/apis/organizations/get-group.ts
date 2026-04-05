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
import { DtoOrganizationAccess } from '../../interfaces/dto.organizationaccess';

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description GetGroupRes Success Response Type
 */
export type GetGroupRes = DtoOrganizationAccess;

/**
 * @description GetGroupError Error Response Type
 */
export type GetGroupError = unknown;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* group-resource:r
* @tags Organizations
* @name getGroup
* @summary 获取指定组织信息。Get information for the specified organization.
* @request get:/{group}

----------------------------------
* @param {string} arg0
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function getGroup(
  group: string,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<GetGroupRes, GetGroupError>> {
  return await fetch.request<GetGroupRes, GetGroupError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${group}`,
    _apiTag: '/{group}',
    method: 'get'
  });
}
