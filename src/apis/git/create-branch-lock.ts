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
 * @description createBranchLock request params
 */
export interface CreateBranchLockParams {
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
 * @description CreateBranchLockRes Success Response Type
 */
export type CreateBranchLockRes = unknown;

/**
 * @description CreateBranchLockError Error Response Type
 */
export type CreateBranchLockError = DieWebError;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-code:rw
* @tags Git
* @name createBranchLock
* @summary 锁定分支
* @request post:/{repo}/-/git/branch-locks/{branch}

----------------------------------
* @param {CreateBranchLockParams} arg0 - createBranchLock request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function createBranchLock(
  { repo, branch }: CreateBranchLockParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<CreateBranchLockRes, CreateBranchLockError>> {
  return await fetch.request<CreateBranchLockRes, CreateBranchLockError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/git/branch-locks/${branch}`,
    _apiTag: '/{repo}/-/git/branch-locks/{branch}',
    method: 'post'
  });
}
