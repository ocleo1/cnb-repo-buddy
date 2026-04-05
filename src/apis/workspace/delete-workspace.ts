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
 * @Source /workspace/delete
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { DtoWorkspaceDeleteReq } from '../../interfaces/dto.workspacedeletereq';
import { DtoWorkspaceDeleteResult } from '../../interfaces/dto.workspacedeleteresult';

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description DeleteWorkspaceRes Success Response Type
 */
export type DeleteWorkspaceRes = DtoWorkspaceDeleteResult;

/**
 * @description DeleteWorkspaceError Error Response Type
 */
export type DeleteWorkspaceError = unknown;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* account-engage:rw
* @tags Workspace
* @name deleteWorkspace
* @summary 删除我的云原生开发环境。Delete my workspace.
* @request post:/workspace/delete

----------------------------------
* @param {DtoWorkspaceDeleteReq} arg0
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function deleteWorkspace(
  request: DtoWorkspaceDeleteReq,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<DeleteWorkspaceRes, DeleteWorkspaceError>> {
  return await fetch.request<DeleteWorkspaceRes, DeleteWorkspaceError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: '/workspace/delete',
    _apiTag: '/workspace/delete',
    method: 'post',
    data: request
  });
}
