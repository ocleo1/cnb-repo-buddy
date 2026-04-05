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
 * @description deleteOutsideCollaborators request params
 */
export interface DeleteOutsideCollaboratorsParams {
  /**
   * @description slug
   */
  slug: string;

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
 * @description DeleteOutsideCollaboratorsRes Success Response Type
 */
export type DeleteOutsideCollaboratorsRes = unknown;

/**
 * @description DeleteOutsideCollaboratorsError Error Response Type
 */
export type DeleteOutsideCollaboratorsError = unknown;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-manage:rw
* @tags Members,Collaborators
* @name deleteOutsideCollaborators
* @summary 删除指定仓库的外部贡献者。Removes external contributors from specified repository.
* @request delete:/{slug}/-/outside-collaborators/{username}

----------------------------------
* @param {DeleteOutsideCollaboratorsParams} arg0 - deleteOutsideCollaborators request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function deleteOutsideCollaborators(
  { slug, username }: DeleteOutsideCollaboratorsParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<DeleteOutsideCollaboratorsRes, DeleteOutsideCollaboratorsError>> {
  return await fetch.request<DeleteOutsideCollaboratorsRes, DeleteOutsideCollaboratorsError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${slug}/-/outside-collaborators/${username}`,
    _apiTag: '/{slug}/-/outside-collaborators/{username}',
    method: 'delete'
  });
}
