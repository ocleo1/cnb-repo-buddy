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
import { ApiBranchDetail } from '../../interfaces/api.branchdetail';
import { DieWebError } from '../../interfaces/die.weberror';

/**
 * @description getBranch request params
 */
export interface GetBranchParams {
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
 * @description GetBranchRes Success Response Type
 */
export type GetBranchRes = ApiBranchDetail;

/**
 * @description GetBranchError Error Response Type
 */
export type GetBranchError = DieWebError;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-code:r
* @tags Git
* @name getBranch
* @summary 查询指定分支。Get a branch.
* @request get:/{repo}/-/git/branches/{branch}

----------------------------------
* @param {GetBranchParams} arg0 - getBranch request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function getBranch(
  { repo, branch }: GetBranchParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<GetBranchRes, GetBranchError>> {
  return await fetch.request<GetBranchRes, GetBranchError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/git/branches/${branch}`,
    _apiTag: '/{repo}/-/git/branches/{branch}',
    method: 'get'
  });
}
