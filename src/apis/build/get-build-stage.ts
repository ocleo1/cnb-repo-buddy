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
 * @Source /{repo}/-/build/logs/stage/{sn}/{pipelineId}/{stageId}
 */

import type { IncomingMessage } from 'http';
import fetch, { baseURL } from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { DtoBuildStageResult } from '../../interfaces/dto.buildstageresult';
import { parseResponse } from '@/helpers/responseParser';

/**
 * @description getBuildStage request params
 */
export interface GetBuildStageParams {
  /**
   * @description Repo path
   */
  repo: string;

  /**
   * @description SN
   */
  sn: string;

  /**
   * @description PipelineId
   */
  pipelineId: string;

  /**
   * @description stageId
   */
  stageId: string;
}

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description GetBuildStageRes Success Response Type
 */
export type GetBuildStageRes = DtoBuildStageResult;

/**
 * @description GetBuildStageError Error Response Type
 */
export type GetBuildStageError = unknown;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-cnb-trigger:r
* @tags Build
* @name getBuildStage
* @summary 查询流水线Stage详情。Get pipeline build stage detail.
* @request get:/{repo}/-/build/logs/stage/{sn}/{pipelineId}/{stageId}

----------------------------------
* @param {GetBuildStageParams} arg0 - getBuildStage request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function getBuildStage(
  { repo, sn, pipelineId, stageId }: GetBuildStageParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<GetBuildStageRes, GetBuildStageError>> {
  return await fetch.request<GetBuildStageRes, GetBuildStageError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/build/logs/stage/${sn}/${pipelineId}/${stageId}`,
    _apiTag: '/{repo}/-/build/logs/stage/{sn}/{pipelineId}/{stageId}',
    method: 'get'
  });
}

/**
 * @description 使用 Tauri fetch 查询流水线Stage详情
 * @param params - getBuildStage request params
 * @param headers - Request headers (should include Authorization)
 * @returns Promise with build stage detail data
 */
export async function getBuildStageWithFetch(
  { repo, sn, pipelineId, stageId }: GetBuildStageParams,
  headers: Record<string, string> = {}
): Promise<CnbRequestResult<GetBuildStageRes, GetBuildStageError>> {
  const tauriHttp: typeof import('@tauri-apps/plugin-http') = await import('@tauri-apps/plugin-http');

  const response: Response = await tauriHttp.fetch(
    `${baseURL}/${repo}/-/build/logs/stage/${sn}/${pipelineId}/${stageId}`,
    {
      method: 'GET',
      headers
    }
  );

  if (!response.ok) {
    throw new Error(`Failed to fetch build stage: ${response.status} ${response.statusText}`);
  }

  return parseResponse<GetBuildStageRes, GetBuildStageError>(response);
}
