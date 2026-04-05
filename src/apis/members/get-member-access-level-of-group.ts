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
 * @Source /{group}/-/members/access-level
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { DtoMemberAccessLevelInSlugUnion } from '../../interfaces/dto.memberaccesslevelinslugunion';

/**
 * @description getMemberAccessLevelOfGroup request params
 */
export interface GetMemberAccessLevelOfGroupParams {
  /**
   * @description slug
   */
  group: string;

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
 * @description GetMemberAccessLevelOfGroupRes Success Response Type
 */
export type GetMemberAccessLevelOfGroupRes = DtoMemberAccessLevelInSlugUnion;

/**
 * @description GetMemberAccessLevelOfGroupError Error Response Type
 */
export type GetMemberAccessLevelOfGroupError = unknown;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* group-manage:r
* @tags Members
* @name getMemberAccessLevelOfGroup
* @summary 获取指定组织内, 访问成员在当前层级内的权限信息。Get permission information for accessing members at current level.
* @request get:/{group}/-/members/access-level

----------------------------------
* @param {GetMemberAccessLevelOfGroupParams} arg0 - getMemberAccessLevelOfGroup request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function getMemberAccessLevelOfGroup(
  { group, ...query }: GetMemberAccessLevelOfGroupParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<GetMemberAccessLevelOfGroupRes, GetMemberAccessLevelOfGroupError>> {
  return await fetch.request<GetMemberAccessLevelOfGroupRes, GetMemberAccessLevelOfGroupError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${group}/-/members/access-level`,
    _apiTag: '/{group}/-/members/access-level',
    method: 'get',
    params: query
  });
}
