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
 * @Source /{repo}
 */

import type { IncomingMessage } from 'http';
import fetch, { baseURL } from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { parseResponse } from '@/helpers/responseParser';
import { AxiosRequestConfig } from 'axios';
import { DtoRepos4User } from '../../interfaces/dto.repos4user';

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description GetByIDRes Success Response Type
 */
export type GetByIDRes = DtoRepos4User;

/**
 * @description GetByIDError Error Response Type
 */
export type GetByIDError = unknown;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-basic-info:r
* @tags Repositories
* @name getByID
* @summary 获取指定仓库信息。Get information for the specified repository.
* @request get:/{repo}

----------------------------------
* @param {string} arg0
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function getByID(
  repo: string,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<GetByIDRes, GetByIDError>> {
  return await fetch.request<GetByIDRes, GetByIDError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}`,
    _apiTag: '/{repo}',
    method: 'get'
  });
}

/**
 * @description 使用 Tauri fetch 获取指定仓库信息
 * @param repo - Repository path (e.g. "cnb/feedback")
 * @param headers - Request headers (should include Authorization)
 * @returns Promise with repository data
 */
export async function getByIdWithFetch(
  repo: string,
  headers: Record<string, string> = {}
): Promise<CnbRequestResult<GetByIDRes, GetByIDError>> {
  const tauriHttp: typeof import('@tauri-apps/plugin-http') = await import('@tauri-apps/plugin-http');

  const url = new URL(`/${repo}`, baseURL);

  const response: Response = await tauriHttp.fetch(url.toString(), {
    method: 'GET',
    headers
  });

  return parseResponse<GetByIDRes, GetByIDError>(response);
}
