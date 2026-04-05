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
 * @Source /{slug}/-/settings/archive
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
 * @description ArchiveRepoRes Success Response Type
 */
export type ArchiveRepoRes = unknown;

/**
 * @description ArchiveRepoError Error Response Type
 */
export type ArchiveRepoError = unknown;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-manage:rw,repo-code:rw
* @tags Repositories
* @name archiveRepo
* @summary 仓库归档。Archive a repository.
* @request post:/{slug}/-/settings/archive

----------------------------------
* @param {string} arg0
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function archiveRepo(
  slug: string,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<ArchiveRepoRes, ArchiveRepoError>> {
  return await fetch.request<ArchiveRepoRes, ArchiveRepoError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${slug}/-/settings/archive`,
    _apiTag: '/{slug}/-/settings/archive',
    method: 'post'
  });
}
