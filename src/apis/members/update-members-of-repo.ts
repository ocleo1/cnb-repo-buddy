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
 * @description updateMembersOfRepo request params
 */
export interface UpdateMembersOfRepoParams {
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
 * @description UpdateMembersOfRepoRes Success Response Type
 */
export type UpdateMembersOfRepoRes = unknown;

/**
 * @description UpdateMembersOfRepoError Error Response Type
 */
export type UpdateMembersOfRepoError = unknown;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-manage:rw
* @tags Members
* @name updateMembersOfRepo
* @summary 更新指定仓库内的直接成员权限信息。Update permission information for direct members in specified repository.
* @request put:/{repo}/-/members/{username}

----------------------------------
* @param {UpdateMembersOfRepoParams} arg0 - updateMembersOfRepo request params
* @param {DtoUpdateMembersRequest} arg1
* @param {RequestConfig} arg2 - Other reuqest params
*/
export async function updateMembersOfRepo(
  { repo, username }: UpdateMembersOfRepoParams,
  request: DtoUpdateMembersRequest,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<UpdateMembersOfRepoRes, UpdateMembersOfRepoError>> {
  return await fetch.request<UpdateMembersOfRepoRes, UpdateMembersOfRepoError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/members/${username}`,
    _apiTag: '/{repo}/-/members/{username}',
    method: 'put',
    data: request
  });
}
