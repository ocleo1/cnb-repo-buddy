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
 * @Source /{slug}/-/settings
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { DtoGroupSettingReq } from '../../interfaces/dto.groupsettingreq';

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description UpdateGroupSettingRes Success Response Type
 */
export type UpdateGroupSettingRes = unknown;

/**
 * @description UpdateGroupSettingError Error Response Type
 */
export type UpdateGroupSettingError = unknown;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* group-manage:rw
* @tags Organizations
* @name updateGroupSetting
* @summary 更新指定组织的配置。Updates the configuration for the specified organization.
* @request put:/{slug}/-/settings

----------------------------------
* @param {string} arg0
* @param {DtoGroupSettingReq} arg1
* @param {RequestConfig} arg2 - Other reuqest params
*/
export async function updateGroupSetting(
  slug: string,
  request: DtoGroupSettingReq,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<UpdateGroupSettingRes, UpdateGroupSettingError>> {
  return await fetch.request<UpdateGroupSettingRes, UpdateGroupSettingError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${slug}/-/settings`,
    _apiTag: '/{slug}/-/settings',
    method: 'put',
    data: request
  });
}
