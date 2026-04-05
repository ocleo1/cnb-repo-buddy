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
 * @Source /{repo}/-/members/{username}/access-level
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { DtoMemberAccessLevel } from '../../interfaces/dto.memberaccesslevel';

/**
 * @description listMemberAccessLevelOfRepo request params
 */
export interface ListMemberAccessLevelOfRepoParams {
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
 * @description ListMemberAccessLevelOfRepoRes Success Response Type
 */
export type ListMemberAccessLevelOfRepoRes = DtoMemberAccessLevel[];

/**
 * @description ListMemberAccessLevelOfRepoError Error Response Type
 */
export type ListMemberAccessLevelOfRepoError = unknown;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-manage:r
* @tags Members
* @name listMemberAccessLevelOfRepo
* @summary 获取指定仓库内指定成员的权限信息, 结果按组织层级来展示, 包含上层组织的权限继承信息。Get specified member's permissions with organizational hierarchy.
* @request get:/{repo}/-/members/{username}/access-level

----------------------------------
* @param {ListMemberAccessLevelOfRepoParams} arg0 - listMemberAccessLevelOfRepo request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function listMemberAccessLevelOfRepo(
  { repo, username }: ListMemberAccessLevelOfRepoParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<ListMemberAccessLevelOfRepoRes, ListMemberAccessLevelOfRepoError>> {
  return await fetch.request<ListMemberAccessLevelOfRepoRes, ListMemberAccessLevelOfRepoError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/members/${username}/access-level`,
    _apiTag: '/{repo}/-/members/{username}/access-level',
    method: 'get'
  });
}
