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

/**
 * @description deleteMembersOfRepo request params
 */
export interface DeleteMembersOfRepoParams {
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
 * @description DeleteMembersOfRepoRes Success Response Type
 */
export type DeleteMembersOfRepoRes = unknown;

/**
 * @description DeleteMembersOfRepoError Error Response Type
 */
export type DeleteMembersOfRepoError = unknown;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-manage:rw
* @tags Members
* @name deleteMembersOfRepo
* @summary 删除指定仓库的直接成员。Remove direct members from specified repository.
* @request delete:/{repo}/-/members/{username}

----------------------------------
* @param {DeleteMembersOfRepoParams} arg0 - deleteMembersOfRepo request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function deleteMembersOfRepo(
  { repo, username }: DeleteMembersOfRepoParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<DeleteMembersOfRepoRes, DeleteMembersOfRepoError>> {
  return await fetch.request<DeleteMembersOfRepoRes, DeleteMembersOfRepoError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/members/${username}`,
    _apiTag: '/{repo}/-/members/{username}',
    method: 'delete'
  });
}
