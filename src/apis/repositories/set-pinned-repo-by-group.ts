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
 * @Source /{slug}/-/pinned-repos
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { DtoRepos4UserBase } from '../../interfaces/dto.repos4userbase';

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description SetPinnedRepoByGroupRes Success Response Type
 */
export type SetPinnedRepoByGroupRes = DtoRepos4UserBase[];

/**
 * @description SetPinnedRepoByGroupError Error Response Type
 */
export type SetPinnedRepoByGroupError = unknown;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* group-manage:rw
* @tags Repositories
* @name setPinnedRepoByGroup
* @summary 更新指定组织仓库墙。Update the pinned repositories of a group.
* @request put:/{slug}/-/pinned-repos

----------------------------------
* @param {string} arg0
* @param {string} arg1
* @param {RequestConfig} arg2 - Other reuqest params
*/
export async function setPinnedRepoByGroup(
  slug: string,
  request: string[],
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<SetPinnedRepoByGroupRes, SetPinnedRepoByGroupError>> {
  return await fetch.request<SetPinnedRepoByGroupRes, SetPinnedRepoByGroupError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${slug}/-/pinned-repos`,
    _apiTag: '/{slug}/-/pinned-repos',
    method: 'put',
    data: request
  });
}
