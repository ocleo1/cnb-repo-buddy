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
 * @Source /{repo}/-/settings/set_visibility
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';

/**
 * @description setRepoVisibility request params
 */
export interface SetRepoVisibilityParams {
  /**
   * @description repo path
   */
  repo: string;

  /**
   * @description 仓库可见性
   */
  visibility: 'Private' | 'Public' | 'Secret';
}

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description SetRepoVisibilityRes Success Response Type
 */
export type SetRepoVisibilityRes = unknown;

/**
 * @description SetRepoVisibilityError Error Response Type
 */
export type SetRepoVisibilityError = unknown;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-manage:rw
* @tags Repositories
* @name setRepoVisibility
* @summary 改变仓库可见性。Update visibility of repository.
* @request post:/{repo}/-/settings/set_visibility

----------------------------------
* @param {SetRepoVisibilityParams} arg0 - setRepoVisibility request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function setRepoVisibility(
  { repo, ...query }: SetRepoVisibilityParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<SetRepoVisibilityRes, SetRepoVisibilityError>> {
  return await fetch.request<SetRepoVisibilityRes, SetRepoVisibilityError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/settings/set_visibility`,
    _apiTag: '/{repo}/-/settings/set_visibility',
    method: 'post',
    params: query
  });
}
