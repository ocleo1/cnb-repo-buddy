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
 * @Source /{repo}/-/git/branches/{branch}
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { DieWebError } from '../../interfaces/die.weberror';

/**
 * @description deleteBranch request params
 */
export interface DeleteBranchParams {
  /**
   * @description 不带.git后缀的仓库名称。格式：`组织名称/仓库名称`
   */
  repo: string;

  /**
   * @description 分支名称。
   */
  branch: string;
}

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description DeleteBranchRes Success Response Type
 */
export type DeleteBranchRes = unknown;

/**
 * @description DeleteBranchError Error Response Type
 */
export type DeleteBranchError = DieWebError;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-code:rw
* @tags Git
* @name deleteBranch
* @summary 删除指定分支。Delete the specified branch.
* @request delete:/{repo}/-/git/branches/{branch}

----------------------------------
* @param {DeleteBranchParams} arg0 - deleteBranch request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function deleteBranch(
  { repo, branch }: DeleteBranchParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<DeleteBranchRes, DeleteBranchError>> {
  return await fetch.request<DeleteBranchRes, DeleteBranchError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/git/branches/${branch}`,
    _apiTag: '/{repo}/-/git/branches/{branch}',
    method: 'delete'
  });
}
