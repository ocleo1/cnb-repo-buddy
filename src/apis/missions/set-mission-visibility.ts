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
 * @Source /{mission}/-/settings/set_visibility
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';

/**
 * @description setMissionVisibility request params
 */
export interface SetMissionVisibilityParams {
  /**
   * @description mission path
   */
  mission: string;

  /**
   * @description 任务集可见性
   */
  visibility: 'Private' | 'Public';
}

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description SetMissionVisibilityRes Success Response Type
 */
export type SetMissionVisibilityRes = unknown;

/**
 * @description SetMissionVisibilityError Error Response Type
 */
export type SetMissionVisibilityError = unknown;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* mission-manage:rw
* @tags Missions
* @name setMissionVisibility
* @summary 改变任务集可见性。Update the visibility of a mission.
* @request post:/{mission}/-/settings/set_visibility

----------------------------------
* @param {SetMissionVisibilityParams} arg0 - setMissionVisibility request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function setMissionVisibility(
  { mission, ...query }: SetMissionVisibilityParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<SetMissionVisibilityRes, SetMissionVisibilityError>> {
  return await fetch.request<SetMissionVisibilityRes, SetMissionVisibilityError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${mission}/-/settings/set_visibility`,
    _apiTag: '/{mission}/-/settings/set_visibility',
    method: 'post',
    params: query
  });
}
