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
import { DtoUpdateGroupReq } from '../../interfaces/dto.updategroupreq';

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description UpdateOrganizationRes Success Response Type
 */
export type UpdateOrganizationRes = unknown;

/**
 * @description UpdateOrganizationError Error Response Type
 */
export type UpdateOrganizationError = unknown;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* group-manage:rw
* @tags Organizations
* @name updateOrganization
* @summary 更新组织信息, 可更新的内容为: 组织描述, 组织展示名称, 组织网站, 组织联系邮箱。Updates organization information including: description, display name, website URL and contact email.
* @request put:/{group}

----------------------------------
* @param {string} arg0
* @param {DtoUpdateGroupReq} arg1
* @param {RequestConfig} arg2 - Other reuqest params
*/
export async function updateOrganization(
  group: string,
  request: DtoUpdateGroupReq,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<UpdateOrganizationRes, UpdateOrganizationError>> {
  return await fetch.request<UpdateOrganizationRes, UpdateOrganizationError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${group}`,
    _apiTag: '/{group}',
    method: 'put',
    data: request
  });
}
