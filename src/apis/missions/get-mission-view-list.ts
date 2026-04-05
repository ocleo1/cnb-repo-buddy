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
 * @Source /{mission}/-/mission/view-list
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { DtoMissionView } from '../../interfaces/dto.missionview';

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description GetMissionViewListRes Success Response Type
 */
export type GetMissionViewListRes = DtoMissionView[];

/**
 * @description GetMissionViewListError Error Response Type
 */
export type GetMissionViewListError = unknown;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* mission-manage:r
* @tags Missions
* @name getMissionViewList
* @summary 获取任务集视图列表。Get view list of a mission.
* @request get:/{mission}/-/mission/view-list

----------------------------------
* @param {string} arg0
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function getMissionViewList(
  mission: string,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<GetMissionViewListRes, GetMissionViewListError>> {
  return await fetch.request<GetMissionViewListRes, GetMissionViewListError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${mission}/-/mission/view-list`,
    _apiTag: '/{mission}/-/mission/view-list',
    method: 'get'
  });
}
