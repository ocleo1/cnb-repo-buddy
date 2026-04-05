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
 * @Source /{registry}/-/members/{username}
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { DtoUpdateMembersRequest } from '../../interfaces/dto.updatemembersrequest';

/**
 * @description addMembersOfRegistry request params
 */
export interface AddMembersOfRegistryParams {
  /**
   * @description slug
   */
  registry: string;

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
 * @description AddMembersOfRegistryRes Success Response Type
 */
export type AddMembersOfRegistryRes = unknown;

/**
 * @description AddMembersOfRegistryError Error Response Type
 */
export type AddMembersOfRegistryError = unknown;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* registry-manage:rw
* @tags Members
* @name addMembersOfRegistry
* @summary 添加成员。Add members.
* @request post:/{registry}/-/members/{username}

----------------------------------
* @param {AddMembersOfRegistryParams} arg0 - addMembersOfRegistry request params
* @param {DtoUpdateMembersRequest} arg1
* @param {RequestConfig} arg2 - Other reuqest params
*/
export async function addMembersOfRegistry(
  { registry, username }: AddMembersOfRegistryParams,
  request: DtoUpdateMembersRequest,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<AddMembersOfRegistryRes, AddMembersOfRegistryError>> {
  return await fetch.request<AddMembersOfRegistryRes, AddMembersOfRegistryError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${registry}/-/members/${username}`,
    _apiTag: '/{registry}/-/members/{username}',
    method: 'post',
    data: request
  });
}
