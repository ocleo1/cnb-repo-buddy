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
 * @Source /{repo}/-/transfer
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
 * @description TransferRepoRes Success Response Type
 */
export type TransferRepoRes = unknown;

/**
 * @description TransferRepoError Error Response Type
 */
export type TransferRepoError = unknown;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-manage:rw,repo-code:rw
* @tags Repositories
* @name transferRepo
* @summary 转移仓库。Transfer a repository.
* @request post:/{repo}/-/transfer

----------------------------------
* @param {string} arg0
* @param {DtoTransferSlugReq} arg1
* @param {RequestConfig} arg2 - Other reuqest params
*/
export async function transferRepo(
  repo: string,
  request: DtoTransferSlugReq,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<TransferRepoRes, TransferRepoError>> {
  return await fetch.request<TransferRepoRes, TransferRepoError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/transfer`,
    _apiTag: '/{repo}/-/transfer',
    method: 'post',
    data: request
  });
}
