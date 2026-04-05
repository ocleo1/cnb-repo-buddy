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
 * @Source /{repo}/-/git/branch-locks/{branch}
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { DieWebError } from '../../interfaces/die.weberror';

/**
 * @description deleteBranchLock request params
 */
export interface DeleteBranchLockParams {
  /**
   * @description 不带.git后缀的仓库名称。格式：`组织名称/仓库名称`
   */
  repo: string;

  /**
   * @description 分支名称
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
 * @description DeleteBranchLockRes Success Response Type
 */
export type DeleteBranchLockRes = unknown;

/**
 * @description DeleteBranchLockError Error Response Type
 */
export type DeleteBranchLockError = DieWebError;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-code:rw
* @tags Git
* @name deleteBranchLock
* @summary 解除锁定分支
* @request delete:/{repo}/-/git/branch-locks/{branch}

----------------------------------
* @param {DeleteBranchLockParams} arg0 - deleteBranchLock request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function deleteBranchLock(
  { repo, branch }: DeleteBranchLockParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<DeleteBranchLockRes, DeleteBranchLockError>> {
  return await fetch.request<DeleteBranchLockRes, DeleteBranchLockError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/git/branch-locks/${branch}`,
    _apiTag: '/{repo}/-/git/branch-locks/{branch}',
    method: 'delete'
  });
}
