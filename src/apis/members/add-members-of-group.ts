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
 * @description addMembersOfGroup request params
 */
export interface AddMembersOfGroupParams {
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
 * @description AddMembersOfGroupRes Success Response Type
 */
export type AddMembersOfGroupRes = unknown;

/**
 * @description AddMembersOfGroupError Error Response Type
 */
export type AddMembersOfGroupError = unknown;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* group-manage:rw
* @tags Members
* @name addMembersOfGroup
* @summary 添加成员。Add members.
* @request post:/{group}/-/members/{username}

----------------------------------
* @param {AddMembersOfGroupParams} arg0 - addMembersOfGroup request params
* @param {DtoUpdateMembersRequest} arg1
* @param {RequestConfig} arg2 - Other reuqest params
*/
export async function addMembersOfGroup(
  { group, username }: AddMembersOfGroupParams,
  request: DtoUpdateMembersRequest,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<AddMembersOfGroupRes, AddMembersOfGroupError>> {
  return await fetch.request<AddMembersOfGroupRes, AddMembersOfGroupError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${group}/-/members/${username}`,
    _apiTag: '/{group}/-/members/{username}',
    method: 'post',
    data: request
  });
}
