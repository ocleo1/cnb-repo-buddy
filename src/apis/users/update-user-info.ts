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
 * @Source /user
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { DtoUpdateUserInfoPayload } from '../../interfaces/dto.updateuserinfopayload';

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description UpdateUserInfoRes Success Response Type
 */
export type UpdateUserInfoRes = unknown;

/**
 * @description UpdateUserInfoError Error Response Type
 */
export type UpdateUserInfoError = unknown;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* account-profile:rw
* @tags Users
* @name updateUserInfo
* @summary 更新指定用户的详情信息。Updates the specified user's profile information.
* @request post:/user

----------------------------------
* @param {DtoUpdateUserInfoPayload} arg0
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function updateUserInfo(
  request: DtoUpdateUserInfoPayload,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<UpdateUserInfoRes, UpdateUserInfoError>> {
  return await fetch.request<UpdateUserInfoRes, UpdateUserInfoError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: '/user',
    _apiTag: '/user',
    method: 'post',
    data: request
  });
}
