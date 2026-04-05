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
 * @Source /{group}/-/transfer
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { DtoTransferSlugReq } from '../../interfaces/dto.transferslugreq';

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description TransferGroupRes Success Response Type
 */
export type TransferGroupRes = unknown;

/**
 * @description TransferGroupError Error Response Type
 */
export type TransferGroupError = unknown;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* group-manage:rw
* @tags Organizations
* @name transferGroup
* @summary 转移组织。Transfer an organization.
* @request post:/{group}/-/transfer

----------------------------------
* @param {string} arg0
* @param {DtoTransferSlugReq} arg1
* @param {RequestConfig} arg2 - Other reuqest params
*/
export async function transferGroup(
  group: string,
  request: DtoTransferSlugReq,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<TransferGroupRes, TransferGroupError>> {
  return await fetch.request<TransferGroupRes, TransferGroupError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${group}/-/transfer`,
    _apiTag: '/{group}/-/transfer',
    method: 'post',
    data: request
  });
}
