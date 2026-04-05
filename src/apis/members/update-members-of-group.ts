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
import { DtoUpdateMembersRequest } from '../../interfaces/dto.updatemembersrequest';

/**
 * @description updateMembersOfGroup request params
 */
export interface UpdateMembersOfGroupParams {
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
 * @description UpdateMembersOfGroupRes Success Response Type
 */
export type UpdateMembersOfGroupRes = unknown;

/**
 * @description UpdateMembersOfGroupError Error Response Type
 */
export type UpdateMembersOfGroupError = unknown;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* group-manage:rw
* @tags Members
* @name updateMembersOfGroup
* @summary 更新指定组织的直接成员权限信息。Update permission information for direct members in specified organization.
* @request put:/{group}/-/members/{username}

----------------------------------
* @param {UpdateMembersOfGroupParams} arg0 - updateMembersOfGroup request params
* @param {DtoUpdateMembersRequest} arg1
* @param {RequestConfig} arg2 - Other reuqest params
*/
export async function updateMembersOfGroup(
  { group, username }: UpdateMembersOfGroupParams,
  request: DtoUpdateMembersRequest,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<UpdateMembersOfGroupRes, UpdateMembersOfGroupError>> {
  return await fetch.request<UpdateMembersOfGroupRes, UpdateMembersOfGroupError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${group}/-/members/${username}`,
    _apiTag: '/{group}/-/members/{username}',
    method: 'put',
    data: request
  });
}
