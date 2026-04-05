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
 * @Source /{repo}/-/git/branches
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { ApiBranch } from '../../interfaces/api.branch';
import { DieWebError } from '../../interfaces/die.weberror';

/**
 * @description listBranches request params
 */
export interface ListBranchesParams {
  /**
   * @description 不带.git后缀的仓库名称。格式：`组织名称/仓库名称`
   */
  repo: string;

  /**
   * @description 分页页码。
   * @default 1
   */
  page?: number;

  /**
   * @description 分页页大小。
   * @default 10
   */
  page_size?: number;
}

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description ListBranchesRes Success Response Type
 */
export type ListBranchesRes = ApiBranch[];

/**
 * @description ListBranchesError Error Response Type
 */
export type ListBranchesError = DieWebError;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-code:r
* @tags Git
* @name listBranches
* @summary 查询分支列表。List branches.
* @request get:/{repo}/-/git/branches

----------------------------------
* @param {ListBranchesParams} arg0 - listBranches request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function listBranches(
  { repo, ...query }: ListBranchesParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<ListBranchesRes, ListBranchesError>> {
  return await fetch.request<ListBranchesRes, ListBranchesError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/git/branches`,
    _apiTag: '/{repo}/-/git/branches',
    method: 'get',
    params: query
  });
}
