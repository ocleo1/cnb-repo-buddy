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
 * @Source /{slug}/-/outside-collaborators/{username}
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';

/**
 * @description updateOutsideCollaborators request params
 */
export interface UpdateOutsideCollaboratorsParams {
  /**
   * @description slug
   */
  slug: string;

  /**
   * @description username
   */
  username: string;

  /**
   * @description Role
   */
  role: 'Guest' | 'Reporter' | 'Developer';
}

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description UpdateOutsideCollaboratorsRes Success Response Type
 */
export type UpdateOutsideCollaboratorsRes = unknown;

/**
 * @description UpdateOutsideCollaboratorsError Error Response Type
 */
export type UpdateOutsideCollaboratorsError = unknown;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-manage:rw
* @tags Members,Collaborators
* @name updateOutsideCollaborators
* @summary 更新指定仓库的外部贡献者权限信息。 Update permission information for external contributors in specified repository.
* @request put:/{slug}/-/outside-collaborators/{username}

----------------------------------
* @param {UpdateOutsideCollaboratorsParams} arg0 - updateOutsideCollaborators request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function updateOutsideCollaborators(
  { slug, username, ...query }: UpdateOutsideCollaboratorsParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<UpdateOutsideCollaboratorsRes, UpdateOutsideCollaboratorsError>> {
  return await fetch.request<UpdateOutsideCollaboratorsRes, UpdateOutsideCollaboratorsError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${slug}/-/outside-collaborators/${username}`,
    _apiTag: '/{slug}/-/outside-collaborators/{username}',
    method: 'put',
    params: query
  });
}
