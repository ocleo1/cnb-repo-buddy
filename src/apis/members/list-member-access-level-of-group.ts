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
 * @Source /{group}/-/members/{username}/access-level
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { DtoMemberAccessLevel } from '../../interfaces/dto.memberaccesslevel';

/**
 * @description listMemberAccessLevelOfGroup request params
 */
export interface ListMemberAccessLevelOfGroupParams {
  /**
   * @description slug
   */
  group: string;

  /**
   * @description username
   */
  username: string;
}

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description ListMemberAccessLevelOfGroupRes Success Response Type
 */
export type ListMemberAccessLevelOfGroupRes = DtoMemberAccessLevel[];

/**
 * @description ListMemberAccessLevelOfGroupError Error Response Type
 */
export type ListMemberAccessLevelOfGroupError = unknown;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* group-manage:r
* @tags Members
* @name listMemberAccessLevelOfGroup
* @summary 获取指定组织内指定成员的权限信息, 结果按组织层级来展示, 包含上层组织的权限继承信息。Get specified member's permissions with organizational hierarchy.
* @request get:/{group}/-/members/{username}/access-level

----------------------------------
* @param {ListMemberAccessLevelOfGroupParams} arg0 - listMemberAccessLevelOfGroup request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function listMemberAccessLevelOfGroup(
  { group, username }: ListMemberAccessLevelOfGroupParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<ListMemberAccessLevelOfGroupRes, ListMemberAccessLevelOfGroupError>> {
  return await fetch.request<ListMemberAccessLevelOfGroupRes, ListMemberAccessLevelOfGroupError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${group}/-/members/${username}/access-level`,
    _apiTag: '/{group}/-/members/{username}/access-level',
    method: 'get'
  });
}
