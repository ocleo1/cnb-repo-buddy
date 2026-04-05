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
 * @description PutPushLimitSettingsRes Success Response Type
 */
export type PutPushLimitSettingsRes = unknown;

/**
 * @description PutPushLimitSettingsError Error Response Type
 */
export type PutPushLimitSettingsError = DieWebError;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-manage:rw
* @tags GitSettings
* @name putPushLimitSettings
* @summary 设置仓库推送设置。Set push limit settings.
* @request put:/{repo}/-/settings/push-limit

----------------------------------
* @param {string} arg0
* @param {ApiPushLimitSettings} arg1
* @param {RequestConfig} arg2 - Other reuqest params
*/
export async function putPushLimitSettings(
  repo: string,
  push_limit_form: ApiPushLimitSettings,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<PutPushLimitSettingsRes, PutPushLimitSettingsError>> {
  return await fetch.request<PutPushLimitSettingsRes, PutPushLimitSettingsError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/settings/push-limit`,
    _apiTag: '/{repo}/-/settings/push-limit',
    method: 'put',
    data: push_limit_form
  });
}
