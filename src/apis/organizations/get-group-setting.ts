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
import { DtoOrganizationSettingWithParent } from '../../interfaces/dto.organizationsettingwithparent';

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description GetGroupSettingRes Success Response Type
 */
export type GetGroupSettingRes = DtoOrganizationSettingWithParent;

/**
 * @description GetGroupSettingError Error Response Type
 */
export type GetGroupSettingError = unknown;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* group-manage:r
* @tags Organizations
* @name getGroupSetting
* @summary 获取指定组织的配置详情。Get the configuration details for the specified organization.
* @request get:/{slug}/-/settings

----------------------------------
* @param {string} arg0
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function getGroupSetting(
  slug: string,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<GetGroupSettingRes, GetGroupSettingError>> {
  return await fetch.request<GetGroupSettingRes, GetGroupSettingError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${slug}/-/settings`,
    _apiTag: '/{slug}/-/settings',
    method: 'get'
  });
}
