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
 * @Source /{repo}/-/members/{username}
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { DtoUpdateMembersRequest } from '../../interfaces/dto.updatemembersrequest';

/**
 * @description addMembersOfRepo request params
 */
export interface AddMembersOfRepoParams {
  /**
   * @description slug
   */
  repo: string;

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
 * @description AddMembersOfRepoRes Success Response Type
 */
export type AddMembersOfRepoRes = unknown;

/**
 * @description AddMembersOfRepoError Error Response Type
 */
export type AddMembersOfRepoError = unknown;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-manage:rw
* @tags Members
* @name addMembersOfRepo
* @summary 添加成员。Add members.
* @request post:/{repo}/-/members/{username}

----------------------------------
* @param {AddMembersOfRepoParams} arg0 - addMembersOfRepo request params
* @param {DtoUpdateMembersRequest} arg1
* @param {RequestConfig} arg2 - Other reuqest params
*/
export async function addMembersOfRepo(
  { repo, username }: AddMembersOfRepoParams,
  request: DtoUpdateMembersRequest,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<AddMembersOfRepoRes, AddMembersOfRepoError>> {
  return await fetch.request<AddMembersOfRepoRes, AddMembersOfRepoError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/members/${username}`,
    _apiTag: '/{repo}/-/members/{username}',
    method: 'post',
    data: request
  });
}
