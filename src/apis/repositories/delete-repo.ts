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

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description DeleteRepoRes Success Response Type
 */
export type DeleteRepoRes = unknown;

/**
 * @description DeleteRepoError Error Response Type
 */
export type DeleteRepoError = unknown;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-delete:rw
* @tags Repositories
* @name deleteRepo
* @summary 删除指定仓库。Delete the specified repository.
* @request delete:/{repo}

----------------------------------
* @param {string} arg0
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function deleteRepo(
  repo: string,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<DeleteRepoRes, DeleteRepoError>> {
  return await fetch.request<DeleteRepoRes, DeleteRepoError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}`,
    _apiTag: '/{repo}',
    method: 'delete'
  });
}
