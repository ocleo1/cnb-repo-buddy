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
 * @Source /{repo}/-/releases/{release_id}
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { DieWebError } from '../../interfaces/die.weberror';

/**
 * @description deleteRelease request params
 */
export interface DeleteReleaseParams {
  /**
   * @description 不带.git后缀的仓库名称。格式：`组织名称/仓库名称`
   */
  repo: string;

  /**
   * @description 版本唯一标识符。
   */
  release_id: string;
}

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description DeleteReleaseRes Success Response Type
 */
export type DeleteReleaseRes = unknown;

/**
 * @description DeleteReleaseError Error Response Type
 */
export type DeleteReleaseError = DieWebError;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-code:rw
* @tags Releases
* @name deleteRelease
* @summary 删除指定的 release。Delete a release.
* @request delete:/{repo}/-/releases/{release_id}

----------------------------------
* @param {DeleteReleaseParams} arg0 - deleteRelease request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function deleteRelease(
  { repo, release_id }: DeleteReleaseParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<DeleteReleaseRes, DeleteReleaseError>> {
  return await fetch.request<DeleteReleaseRes, DeleteReleaseError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/releases/${release_id}`,
    _apiTag: '/{repo}/-/releases/{release_id}',
    method: 'delete'
  });
}
