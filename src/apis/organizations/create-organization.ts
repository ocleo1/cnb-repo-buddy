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
 * @Source /groups
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { DtoCreateGroupReq } from '../../interfaces/dto.creategroupreq';

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description CreateOrganizationRes Success Response Type
 */
export type CreateOrganizationRes = unknown;

/**
 * @description CreateOrganizationError Error Response Type
 */
export type CreateOrganizationError = unknown;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* group-manage:rw
* @tags Organizations
* @name createOrganization
* @summary 创建新组织。Create new organization.
* @request post:/groups

----------------------------------
* @param {DtoCreateGroupReq} arg0
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function createOrganization(
  request: DtoCreateGroupReq,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<CreateOrganizationRes, CreateOrganizationError>> {
  return await fetch.request<CreateOrganizationRes, CreateOrganizationError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: '/groups',
    _apiTag: '/groups',
    method: 'post',
    data: request
  });
}
