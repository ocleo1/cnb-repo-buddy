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
 * @Source /{slug}/-/missions
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { DtoCreateMissionReq } from '../../interfaces/dto.createmissionreq';

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description CreateMissionRes Success Response Type
 */
export type CreateMissionRes = unknown;

/**
 * @description CreateMissionError Error Response Type
 */
export type CreateMissionError = unknown;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* group-resource:rw
* @tags Missions
* @name createMission
* @summary 创建任务集。Create a mission.
* @request post:/{slug}/-/missions

----------------------------------
* @param {string} arg0
* @param {DtoCreateMissionReq} arg1
* @param {RequestConfig} arg2 - Other reuqest params
*/
export async function createMission(
  slug: string,
  request: DtoCreateMissionReq,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<CreateMissionRes, CreateMissionError>> {
  return await fetch.request<CreateMissionRes, CreateMissionError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${slug}/-/missions`,
    _apiTag: '/{slug}/-/missions',
    method: 'post',
    data: request
  });
}
