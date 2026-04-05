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
 * @Source /{repo}/-/settings/push-limit
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { ApiPushLimitSettings } from '../../interfaces/api.pushlimitsettings';
import { DieWebError } from '../../interfaces/die.weberror';

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description GetPushLimitSettingsRes Success Response Type
 */
export type GetPushLimitSettingsRes = ApiPushLimitSettings;

/**
 * @description GetPushLimitSettingsError Error Response Type
 */
export type GetPushLimitSettingsError = DieWebError;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-manage:r
* @tags GitSettings
* @name getPushLimitSettings
* @summary 查询仓库推送设置。List push limit settings.
* @request get:/{repo}/-/settings/push-limit

----------------------------------
* @param {string} arg0
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function getPushLimitSettings(
  repo: string,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<GetPushLimitSettingsRes, GetPushLimitSettingsError>> {
  return await fetch.request<GetPushLimitSettingsRes, GetPushLimitSettingsError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/settings/push-limit`,
    _apiTag: '/{repo}/-/settings/push-limit',
    method: 'get'
  });
}
