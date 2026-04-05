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
 * @Source /{repo}/-/members/access-level
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { DtoMemberAccessLevelInSlugUnion } from '../../interfaces/dto.memberaccesslevelinslugunion';

/**
 * @description getMemberAccessLevelOfRepo request params
 */
export interface GetMemberAccessLevelOfRepoParams {
  /**
   * @description slug
   */
  repo: string;

  /**
   * @description 是否包含继承的权限。If inherited permissions are included.
   * @default true
   */
  include_inherit?: boolean;
}

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description GetMemberAccessLevelOfRepoRes Success Response Type
 */
export type GetMemberAccessLevelOfRepoRes = DtoMemberAccessLevelInSlugUnion;

/**
 * @description GetMemberAccessLevelOfRepoError Error Response Type
 */
export type GetMemberAccessLevelOfRepoError = unknown;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-manage:r
* @tags Members
* @name getMemberAccessLevelOfRepo
* @summary 获取指定仓库内, 访问成员在当前层级内的权限信息。Get permission information for accessing members at current level.
* @request get:/{repo}/-/members/access-level

----------------------------------
* @param {GetMemberAccessLevelOfRepoParams} arg0 - getMemberAccessLevelOfRepo request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function getMemberAccessLevelOfRepo(
  { repo, ...query }: GetMemberAccessLevelOfRepoParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<GetMemberAccessLevelOfRepoRes, GetMemberAccessLevelOfRepoError>> {
  return await fetch.request<GetMemberAccessLevelOfRepoRes, GetMemberAccessLevelOfRepoError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/members/access-level`,
    _apiTag: '/{repo}/-/members/access-level',
    method: 'get',
    params: query
  });
}
