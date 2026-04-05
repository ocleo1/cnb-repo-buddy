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
 * @description GetPinnedRepoByGroupRes Success Response Type
 */
export type GetPinnedRepoByGroupRes = DtoRepos4UserBase[];

/**
 * @description GetPinnedRepoByGroupError Error Response Type
 */
export type GetPinnedRepoByGroupError = unknown;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* group-manage:r
* @tags Repositories
* @name getPinnedRepoByGroup
* @summary 获取指定组织的仓库墙列表。List the pinned repositories of a group.
* @request get:/{slug}/-/pinned-repos

----------------------------------
* @param {string} arg0
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function getPinnedRepoByGroup(
  slug: string,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<GetPinnedRepoByGroupRes, GetPinnedRepoByGroupError>> {
  return await fetch.request<GetPinnedRepoByGroupRes, GetPinnedRepoByGroupError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${slug}/-/pinned-repos`,
    _apiTag: '/{slug}/-/pinned-repos',
    method: 'get'
  });
}
