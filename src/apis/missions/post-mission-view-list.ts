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
import { DtoMissionPostViewReq } from '../../interfaces/dto.missionpostviewreq';

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description PostMissionViewListRes Success Response Type
 */
export type PostMissionViewListRes = unknown;

/**
 * @description PostMissionViewListError Error Response Type
 */
export type PostMissionViewListError = unknown;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* mission-manage:rw
* @tags Missions
* @name postMissionViewList
* @summary 排序任务集视图。Sort mission view list.
* @request post:/{mission}/-/mission/view-list

----------------------------------
* @param {string} arg0
* @param {DtoMissionPostViewReq} arg1
* @param {RequestConfig} arg2 - Other reuqest params
*/
export async function postMissionViewList(
  mission: string,
  request: DtoMissionPostViewReq,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<PostMissionViewListRes, PostMissionViewListError>> {
  return await fetch.request<PostMissionViewListRes, PostMissionViewListError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${mission}/-/mission/view-list`,
    _apiTag: '/{mission}/-/mission/view-list',
    method: 'post',
    data: request
  });
}
