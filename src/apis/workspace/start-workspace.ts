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
 * @Source /{repo}/-/workspace/start
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { DtoStartWorkspaceReq } from '../../interfaces/dto.startworkspacereq';
import { DtoStartWorkspaceResult } from '../../interfaces/dto.startworkspaceresult';

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description StartWorkspaceRes Success Response Type
 */
export type StartWorkspaceRes = DtoStartWorkspaceResult;

/**
 * @description StartWorkspaceError Error Response Type
 */
export type StartWorkspaceError = unknown;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-cnb-trigger:rw
* @tags Workspace
* @name startWorkspace
* @summary 启动云原生开发环境，已存在环境则直接打开，否则重新创建开发环境。Start cloud-native dev. Opens existing env or creates a new one.
* @request post:/{repo}/-/workspace/start

----------------------------------
* @param {string} arg0
* @param {DtoStartWorkspaceReq} arg1
* @param {RequestConfig} arg2 - Other reuqest params
*/
export async function startWorkspace(
  repo: string,
  request: DtoStartWorkspaceReq,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<StartWorkspaceRes, StartWorkspaceError>> {
  return await fetch.request<StartWorkspaceRes, StartWorkspaceError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/workspace/start`,
    _apiTag: '/{repo}/-/workspace/start',
    method: 'post',
    data: request
  });
}
