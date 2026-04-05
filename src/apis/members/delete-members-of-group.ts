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
 * @Source /{group}/-/members/{username}
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';

/**
 * @description deleteMembersOfGroup request params
 */
export interface DeleteMembersOfGroupParams {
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
 * @description DeleteMembersOfGroupRes Success Response Type
 */
export type DeleteMembersOfGroupRes = unknown;

/**
 * @description DeleteMembersOfGroupError Error Response Type
 */
export type DeleteMembersOfGroupError = unknown;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* group-manage:rw
* @tags Members
* @name deleteMembersOfGroup
* @summary 删除指定组织的直接成员。Remove direct members from specified organization.
* @request delete:/{group}/-/members/{username}

----------------------------------
* @param {DeleteMembersOfGroupParams} arg0 - deleteMembersOfGroup request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function deleteMembersOfGroup(
  { group, username }: DeleteMembersOfGroupParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<DeleteMembersOfGroupRes, DeleteMembersOfGroupError>> {
  return await fetch.request<DeleteMembersOfGroupRes, DeleteMembersOfGroupError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${group}/-/members/${username}`,
    _apiTag: '/{group}/-/members/{username}',
    method: 'delete'
  });
}
