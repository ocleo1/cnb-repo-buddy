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
 * @Source /{repo}
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { DtoRepoPatch } from '../../interfaces/dto.repopatch';

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description UpdateRepoRes Success Response Type
 */
export type UpdateRepoRes = unknown;

/**
 * @description UpdateRepoError Error Response Type
 */
export type UpdateRepoError = unknown;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-manage:rw
* @tags Repositories
* @name updateRepo
* @summary 更新仓库信息, 可更新的内容为: 仓库简介, 仓库站点, 仓库主题, 开源许可证。updates repository details including description, website URL,topics and license type.
* @request patch:/{repo}

----------------------------------
* @param {string} arg0
* @param {DtoRepoPatch} arg1
* @param {RequestConfig} arg2 - Other reuqest params
*/
export async function updateRepo(
  repo: string,
  request: DtoRepoPatch,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<UpdateRepoRes, UpdateRepoError>> {
  return await fetch.request<UpdateRepoRes, UpdateRepoError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}`,
    _apiTag: '/{repo}',
    method: 'patch',
    data: request
  });
}
