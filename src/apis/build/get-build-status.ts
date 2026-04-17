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
 * @Source /{repo}/-/build/status/{sn}
 */

import type { IncomingMessage } from 'http';
import fetch, { baseURL } from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { DtoBuildStatusResult } from '../../interfaces/dto.buildstatusresult';
import { parseResponse } from '@/helpers/responseParser';

/**
 * @description getBuildStatus request params
 */
export interface GetBuildStatusParams {
  /**
   * @description Repo path
   */
  repo: string;

  /**
   * @description SN
   */
  sn: string;
}

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description GetBuildStatusRes Success Response Type
 */
export type GetBuildStatusRes = DtoBuildStatusResult;

/**
 * @description GetBuildStatusError Error Response Type
 */
export type GetBuildStatusError = unknown;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-cnb-trigger:r
* @tags Build
* @name getBuildStatus
* @summary 查询流水线构建状态。Get pipeline build status.
* @request get:/{repo}/-/build/status/{sn}

----------------------------------
* @param {GetBuildStatusParams} arg0 - getBuildStatus request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function getBuildStatus(
  { repo, sn }: GetBuildStatusParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<GetBuildStatusRes, GetBuildStatusError>> {
  return await fetch.request<GetBuildStatusRes, GetBuildStatusError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/build/status/${sn}`,
    _apiTag: '/{repo}/-/build/status/{sn}',
    method: 'get'
  });
}

/**
 * @description 使用 Tauri fetch 查询流水线构建状态
 * @param params - getBuildStatus request params
 * @param headers - Request headers (should include Authorization)
 * @returns Promise with build status data
 */
export async function getBuildStatusWithFetch(
  { repo, sn }: GetBuildStatusParams,
  headers: Record<string, string> = {}
): Promise<CnbRequestResult<GetBuildStatusRes, GetBuildStatusError>> {
  const tauriHttp: typeof import('@tauri-apps/plugin-http') = await import('@tauri-apps/plugin-http');

  const response: Response = await tauriHttp.fetch(`${baseURL}/${repo}/-/build/status/${sn}`, {
    method: 'GET',
    headers
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch build status: ${response.status} ${response.statusText}`);
  }

  return parseResponse<GetBuildStatusRes, GetBuildStatusError>(response);
}
