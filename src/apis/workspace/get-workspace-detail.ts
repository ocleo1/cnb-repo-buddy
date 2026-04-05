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
 * @Source /{repo}/-/workspace/detail/{sn}
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { DtoWorkspaceDetailResult } from '../../interfaces/dto.workspacedetailresult';

/**
 * @description getWorkspaceDetail request params
 */
export interface GetWorkspaceDetailParams {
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
 * @description GetWorkspaceDetailRes Success Response Type
 */
export type GetWorkspaceDetailRes = DtoWorkspaceDetailResult;

/**
 * @description GetWorkspaceDetailError Error Response Type
 */
export type GetWorkspaceDetailError = unknown;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-cnb-detail:r
* @tags Workspace
* @name getWorkspaceDetail
* @summary 根据流水线sn查询云原生开发访问地址。Query cloud-native development access address by pipeline SN.
* @request get:/{repo}/-/workspace/detail/{sn}

----------------------------------
* @param {GetWorkspaceDetailParams} arg0 - getWorkspaceDetail request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function getWorkspaceDetail(
  { repo, sn }: GetWorkspaceDetailParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<GetWorkspaceDetailRes, GetWorkspaceDetailError>> {
  return await fetch.request<GetWorkspaceDetailRes, GetWorkspaceDetailError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/workspace/detail/${sn}`,
    _apiTag: '/{repo}/-/workspace/detail/{sn}',
    method: 'get'
  });
}
