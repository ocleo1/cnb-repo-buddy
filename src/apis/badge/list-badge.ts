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
 * @Source /{repo}/-/badge/list
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { DtoListBadgeReq } from '../../interfaces/dto.listbadgereq';
import { DtoListBadgeResult } from '../../interfaces/dto.listbadgeresult';

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description ListBadgeRes Success Response Type
 */
export type ListBadgeRes = DtoListBadgeResult;

/**
 * @description ListBadgeError Error Response Type
 */
export type ListBadgeError = unknown;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-commit-status:r
* @tags Badge
* @name listBadge
* @summary 获取徽章列表数据。List badge data
* @request get:/{repo}/-/badge/list

----------------------------------
* @param {string} arg0
* @param {DtoListBadgeReq} arg1
* @param {RequestConfig} arg2 - Other reuqest params
*/
export async function listBadge(
  repo: string,
  request: DtoListBadgeReq,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<ListBadgeRes, ListBadgeError>> {
  return await fetch.request<ListBadgeRes, ListBadgeError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/badge/list`,
    _apiTag: '/{repo}/-/badge/list',
    method: 'get',
    data: request
  });
}
