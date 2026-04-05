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
 * @Source /user/emails
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { DtoUserEmails } from '../../interfaces/dto.useremails';

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description ListEmailRes Success Response Type
 */
export type ListEmailRes = DtoUserEmails;

/**
 * @description ListEmailError Error Response Type
 */
export type ListEmailError = unknown;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* account-email:r
* @tags Users
* @name listEmail
* @summary 获取用户邮箱列表
* @request get:/user/emails

----------------------------------
* @param {RequestConfig} arg0 - Other reuqest params
*/
export async function listEmail({ req, options, ...axiosConfig }: RequestConfig = {}): Promise<
  CnbRequestResult<ListEmailRes, ListEmailError>
> {
  return await fetch.request<ListEmailRes, ListEmailError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: '/user/emails',
    _apiTag: '/user/emails',
    method: 'get'
  });
}
