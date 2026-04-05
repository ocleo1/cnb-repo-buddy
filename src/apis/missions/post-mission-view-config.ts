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
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description PostMissionViewConfigRes Success Response Type
 */
export type PostMissionViewConfigRes = unknown;

/**
 * @description PostMissionViewConfigError Error Response Type
 */
export type PostMissionViewConfigError = unknown;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* mission-manage:rw
* @tags Missions
* @name postMissionViewConfig
* @summary 设置任务集视图配置信息。Set mission view config.
* @request post:/{mission}/-/mission/view

----------------------------------
* @param {string} arg0
* @param {DtoMissionViewConfig} arg1
* @param {RequestConfig} arg2 - Other reuqest params
*/
export async function postMissionViewConfig(
  mission: string,
  request: DtoMissionViewConfig,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<PostMissionViewConfigRes, PostMissionViewConfigError>> {
  return await fetch.request<PostMissionViewConfigRes, PostMissionViewConfigError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${mission}/-/mission/view`,
    _apiTag: '/{mission}/-/mission/view',
    method: 'post',
    data: request
  });
}
