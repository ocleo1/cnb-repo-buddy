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
 * @Source /{repo}/-/settings/pull-request
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { ApiPullRequestSettings } from '../../interfaces/api.pullrequestsettings';
import { DieWebError } from '../../interfaces/die.weberror';

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description GetPullRequestSettingsRes Success Response Type
 */
export type GetPullRequestSettingsRes = ApiPullRequestSettings;

/**
 * @description GetPullRequestSettingsError Error Response Type
 */
export type GetPullRequestSettingsError = DieWebError;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-manage:r
* @tags GitSettings
* @name getPullRequestSettings
* @summary 查询仓库合并请求设置。List pull request settings.
* @request get:/{repo}/-/settings/pull-request

----------------------------------
* @param {string} arg0
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function getPullRequestSettings(
  repo: string,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<GetPullRequestSettingsRes, GetPullRequestSettingsError>> {
  return await fetch.request<GetPullRequestSettingsRes, GetPullRequestSettingsError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/settings/pull-request`,
    _apiTag: '/{repo}/-/settings/pull-request',
    method: 'get'
  });
}
