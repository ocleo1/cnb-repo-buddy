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
 * @Source /{mission}
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description DeleteMissionRes Success Response Type
 */
export type DeleteMissionRes = unknown;

/**
 * @description DeleteMissionError Error Response Type
 */
export type DeleteMissionError = unknown;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* mission-delete:rw
* @tags Missions
* @name deleteMission
* @summary 删除指定任务集。Delete the specified mission.
* @request delete:/{mission}

----------------------------------
* @param {string} arg0
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function deleteMission(
  mission: string,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<DeleteMissionRes, DeleteMissionError>> {
  return await fetch.request<DeleteMissionRes, DeleteMissionError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${mission}`,
    _apiTag: '/{mission}',
    method: 'delete'
  });
}
