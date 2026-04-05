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
 * @Source /{repo}/-/settings/cloud-native-build
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { ApiPipelineSettings } from '../../interfaces/api.pipelinesettings';
import { DieWebError } from '../../interfaces/die.weberror';

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description GetPipelineSettingsRes Success Response Type
 */
export type GetPipelineSettingsRes = ApiPipelineSettings;

/**
 * @description GetPipelineSettingsError Error Response Type
 */
export type GetPipelineSettingsError = DieWebError;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-manage:r
* @tags GitSettings
* @name getPipelineSettings
* @summary 查询仓库云原生构建设置。List pipeline settings.
* @request get:/{repo}/-/settings/cloud-native-build

----------------------------------
* @param {string} arg0
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function getPipelineSettings(
  repo: string,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<GetPipelineSettingsRes, GetPipelineSettingsError>> {
  return await fetch.request<GetPipelineSettingsRes, GetPipelineSettingsError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/settings/cloud-native-build`,
    _apiTag: '/{repo}/-/settings/cloud-native-build',
    method: 'get'
  });
}
