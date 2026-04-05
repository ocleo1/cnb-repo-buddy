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
 * @Source /{mission}/-/mission/view
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { DtoMissionViewConfig } from '../../interfaces/dto.missionviewconfig';

/**
 * @description getMissionViewConfig request params
 */
export interface GetMissionViewConfigParams {
  /**
   * @description Mission slug
   */
  mission: string;

  /**
   * @description View ID
   */
  id: string;
}

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description GetMissionViewConfigRes Success Response Type
 */
export type GetMissionViewConfigRes = DtoMissionViewConfig;

/**
 * @description GetMissionViewConfigError Error Response Type
 */
export type GetMissionViewConfigError = unknown;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* mission-manage:r
* @tags Missions
* @name getMissionViewConfig
* @summary 查询任务集视图配置信息。Get mission view config.
* @request get:/{mission}/-/mission/view

----------------------------------
* @param {GetMissionViewConfigParams} arg0 - getMissionViewConfig request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function getMissionViewConfig(
  { mission, ...query }: GetMissionViewConfigParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<GetMissionViewConfigRes, GetMissionViewConfigError>> {
  return await fetch.request<GetMissionViewConfigRes, GetMissionViewConfigError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${mission}/-/mission/view`,
    _apiTag: '/{mission}/-/mission/view',
    method: 'get',
    params: query
  });
}
