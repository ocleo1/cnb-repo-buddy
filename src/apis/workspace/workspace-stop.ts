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
 * @Source /workspace/stop
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { DtoWorkspaceStopReq } from '../../interfaces/dto.workspacestopreq';
import { DtoWorkspaceStopResult } from '../../interfaces/dto.workspacestopresult';

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description WorkspaceStopRes Success Response Type
 */
export type WorkspaceStopRes = DtoWorkspaceStopResult;

/**
 * @description WorkspaceStopError Error Response Type
 */
export type WorkspaceStopError = unknown;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* account-engage:rw
* @tags Workspace
* @name workspaceStop
* @summary 停止/关闭我的云原生开发环境。Stop/close my workspace.
* @request post:/workspace/stop

----------------------------------
* @param {DtoWorkspaceStopReq} arg0
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function workspaceStop(
  request: DtoWorkspaceStopReq,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<WorkspaceStopRes, WorkspaceStopError>> {
  return await fetch.request<WorkspaceStopRes, WorkspaceStopError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: '/workspace/stop',
    _apiTag: '/workspace/stop',
    method: 'post',
    data: request
  });
}
