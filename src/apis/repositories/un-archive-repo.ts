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
 * @Source /{slug}/-/settings/unarchive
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
 * @description UnArchiveRepoRes Success Response Type
 */
export type UnArchiveRepoRes = unknown;

/**
 * @description UnArchiveRepoError Error Response Type
 */
export type UnArchiveRepoError = unknown;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-manage:rw,repo-code:rw
* @tags Repositories
* @name unArchiveRepo
* @summary 解除仓库归档。Unarchive a repository.
* @request post:/{slug}/-/settings/unarchive

----------------------------------
* @param {string} arg0
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function unArchiveRepo(
  slug: string,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<UnArchiveRepoRes, UnArchiveRepoError>> {
  return await fetch.request<UnArchiveRepoRes, UnArchiveRepoError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${slug}/-/settings/unarchive`,
    _apiTag: '/{slug}/-/settings/unarchive',
    method: 'post'
  });
}
