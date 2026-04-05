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
 * @Source /{slug}/-/repos
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { DtoCreateRepoReq } from '../../interfaces/dto.createreporeq';

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description CreateRepoRes Success Response Type
 */
export type CreateRepoRes = unknown;

/**
 * @description CreateRepoError Error Response Type
 */
export type CreateRepoError = unknown;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* group-resource:rw
* @tags Repositories
* @name createRepo
* @summary 创建仓库。Create repositories.
* @request post:/{slug}/-/repos

----------------------------------
* @param {string} arg0
* @param {DtoCreateRepoReq} arg1
* @param {RequestConfig} arg2 - Other reuqest params
*/
export async function createRepo(
  slug: string,
  request: DtoCreateRepoReq,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<CreateRepoRes, CreateRepoError>> {
  return await fetch.request<CreateRepoRes, CreateRepoError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${slug}/-/repos`,
    _apiTag: '/{slug}/-/repos',
    method: 'post',
    data: request
  });
}
