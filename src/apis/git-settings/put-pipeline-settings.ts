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
 * @description PutPipelineSettingsRes Success Response Type
 */
export type PutPipelineSettingsRes = unknown;

/**
 * @description PutPipelineSettingsError Error Response Type
 */
export type PutPipelineSettingsError = DieWebError;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-manage:rw
* @tags GitSettings
* @name putPipelineSettings
* @summary 更新仓库云原生构建设置。Update pipeline settings.
* @request put:/{repo}/-/settings/cloud-native-build

----------------------------------
* @param {string} arg0
* @param {ApiPipelineSettings} arg1
* @param {RequestConfig} arg2 - Other reuqest params
*/
export async function putPipelineSettings(
  repo: string,
  pipeline_form: ApiPipelineSettings,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<PutPipelineSettingsRes, PutPipelineSettingsError>> {
  return await fetch.request<PutPipelineSettingsRes, PutPipelineSettingsError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/settings/cloud-native-build`,
    _apiTag: '/{repo}/-/settings/cloud-native-build',
    method: 'put',
    data: pipeline_form
  });
}
