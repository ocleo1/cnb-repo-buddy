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
 * @Source /{repo}/-/build/logs
 */

import type { IncomingMessage } from 'http';
import fetch, { baseURL } from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { DtoBuildLogsResult } from '../../interfaces/dto.buildlogsresult';
import { parseResponse } from '@/helpers/responseParser';

/**
 * @description getBuildLogs request params
 */
export interface GetBuildLogsParams {
  /**
   * @description Repo path
   */
  repo: string;

  /**
   * @description Start date in "YYYY-MM-DD" format, e.g. "2024-12-01"
   */
  createTime?: string;

  /**
   * @description End date in "YYYY-MM-DD" format, e.g. "2024-12-01"
   */
  endTime?: string;

  /**
   * @description Event name, e.g. "push"
   */
  event?: string;

  /**
   * @description Pagination page number, default(1)
   */
  page?: number;

  /**
   * @description Pagination page size, default(30), max(100)
   */
  page_size?: number;

  /**
   * @description Commit ID, e.g. "2221d4535ec0c921bcd0858627c5025a871dd2b5"
   */
  sha?: string;

  /**
   * @description Build SN, e.g. "cnb-1qa-1i3f5ecau
   */
  sn?: string;

  /**
   * @description Source branch name, e.g. "dev"
   */
  sourceRef?: string;

  /**
   * @description Build status: "pending", "success", "error", "cancel"
   */
  status?: string;

  /**
   * @description Target branch name, e.g. "main"
   */
  targetRef?: string;

  /**
   * @description User ID
   */
  userId?: string;

  /**
   * @description Username
   */
  userName?: string;
}

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description GetBuildLogsRes Success Response Type
 */
export type GetBuildLogsRes = DtoBuildLogsResult;

/**
 * @description GetBuildLogsError Error Response Type
 */
export type GetBuildLogsError = unknown;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-cnb-trigger:r
* @tags Build
* @name getBuildLogs
* @summary 查询流水线构建列表。List pipeline builds.
* @request get:/{repo}/-/build/logs

----------------------------------
* @param {GetBuildLogsParams} arg0 - getBuildLogs request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function getBuildLogs(
  { repo, ...query }: GetBuildLogsParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<GetBuildLogsRes, GetBuildLogsError>> {
  return await fetch.request<GetBuildLogsRes, GetBuildLogsError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/build/logs`,
    _apiTag: '/{repo}/-/build/logs',
    method: 'get',
    params: query
  });
}

/**
 * @description 使用 Tauri fetch 查询流水线构建列表
 * @param params - getBuildLogs request params
 * @param headers - Request headers (should include Authorization)
 * @returns Promise with build logs data
 */
export async function getBuildLogsWithFetch(
  { repo, ...query }: GetBuildLogsParams,
  headers: Record<string, string> = {}
): Promise<CnbRequestResult<GetBuildLogsRes, GetBuildLogsError>> {
  const tauriHttp: typeof import('@tauri-apps/plugin-http') = await import('@tauri-apps/plugin-http');

  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(query)) {
    if (value !== undefined && value !== null) {
      params.append(key, String(value));
    }
  }
  const qs = params.toString();
  const url = `${baseURL}/${repo}/-/build/logs${qs ? `?${qs}` : ''}`;

  const response: Response = await tauriHttp.fetch(url, {
    method: 'GET',
    headers
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch build logs: ${response.status} ${response.statusText}`);
  }

  return parseResponse<GetBuildLogsRes, GetBuildLogsError>(response);
}
