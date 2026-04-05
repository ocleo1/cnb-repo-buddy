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
import { ApiRelease } from '../../interfaces/api.release';
import { DieWebError } from '../../interfaces/die.weberror';

/**
 * @description getReleaseByID request params
 */
export interface GetReleaseByIDParams {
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
 * @description GetReleaseByIDRes Success Response Type
 */
export type GetReleaseByIDRes = ApiRelease;

/**
 * @description GetReleaseByIDError Error Response Type
 */
export type GetReleaseByIDError = DieWebError;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-code:r
* @tags Releases
* @name getReleaseByID
* @summary 根据 id	查询指定 release, 包含附件信息。Get a release by id, include assets information.
* @request get:/{repo}/-/releases/{release_id}

----------------------------------
* @param {GetReleaseByIDParams} arg0 - getReleaseByID request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function getReleaseByID(
  { repo, release_id }: GetReleaseByIDParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<GetReleaseByIDRes, GetReleaseByIDError>> {
  return await fetch.request<GetReleaseByIDRes, GetReleaseByIDError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/releases/${release_id}`,
    _apiTag: '/{repo}/-/releases/{release_id}',
    method: 'get'
  });
}
