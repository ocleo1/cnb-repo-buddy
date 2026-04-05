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
 * @description PutMissionViewListRes Success Response Type
 */
export type PutMissionViewListRes = unknown;

/**
 * @description PutMissionViewListError Error Response Type
 */
export type PutMissionViewListError = unknown;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* mission-manage:rw
* @tags Missions
* @name putMissionViewList
* @summary 添加、修改任务集视图。Update a mission view or add a new one.
* @request put:/{mission}/-/mission/view-list

----------------------------------
* @param {string} arg0
* @param {DtoMissionView} arg1
* @param {RequestConfig} arg2 - Other reuqest params
*/
export async function putMissionViewList(
  mission: string,
  request: DtoMissionView,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<PutMissionViewListRes, PutMissionViewListError>> {
  return await fetch.request<PutMissionViewListRes, PutMissionViewListError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${mission}/-/mission/view-list`,
    _apiTag: '/{mission}/-/mission/view-list',
    method: 'put',
    data: request
  });
}
