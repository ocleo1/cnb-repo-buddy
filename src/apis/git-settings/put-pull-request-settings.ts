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
 * @description PutPullRequestSettingsRes Success Response Type
 */
export type PutPullRequestSettingsRes = unknown;

/**
 * @description PutPullRequestSettingsError Error Response Type
 */
export type PutPullRequestSettingsError = DieWebError;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-manage:rw
* @tags GitSettings
* @name putPullRequestSettings
* @summary 更新仓库合并请求设置。Set pull request settings.
* @request put:/{repo}/-/settings/pull-request

----------------------------------
* @param {string} arg0
* @param {ApiPullRequestSettings} arg1
* @param {RequestConfig} arg2 - Other reuqest params
*/
export async function putPullRequestSettings(
  repo: string,
  pull_request_form: ApiPullRequestSettings,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<PutPullRequestSettingsRes, PutPullRequestSettingsError>> {
  return await fetch.request<PutPullRequestSettingsRes, PutPullRequestSettingsError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/settings/pull-request`,
    _apiTag: '/{repo}/-/settings/pull-request',
    method: 'put',
    data: pull_request_form
  });
}
