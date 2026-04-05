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
 * @Source /{mission}/-/members/{username}
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { DtoUpdateMembersRequest } from '../../interfaces/dto.updatemembersrequest';

/**
 * @description addMembersOfMission request params
 */
export interface AddMembersOfMissionParams {
  /**
   * @description slug
   */
  mission: string;

  /**
   * @description username
   */
  username: string;
}

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description AddMembersOfMissionRes Success Response Type
 */
export type AddMembersOfMissionRes = unknown;

/**
 * @description AddMembersOfMissionError Error Response Type
 */
export type AddMembersOfMissionError = unknown;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* mission-manage:rw
* @tags Members
* @name addMembersOfMission
* @summary 添加成员。Add members.
* @request post:/{mission}/-/members/{username}

----------------------------------
* @param {AddMembersOfMissionParams} arg0 - addMembersOfMission request params
* @param {DtoUpdateMembersRequest} arg1
* @param {RequestConfig} arg2 - Other reuqest params
*/
export async function addMembersOfMission(
  { mission, username }: AddMembersOfMissionParams,
  request: DtoUpdateMembersRequest,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<AddMembersOfMissionRes, AddMembersOfMissionError>> {
  return await fetch.request<AddMembersOfMissionRes, AddMembersOfMissionError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${mission}/-/members/${username}`,
    _apiTag: '/{mission}/-/members/{username}',
    method: 'post',
    data: request
  });
}
