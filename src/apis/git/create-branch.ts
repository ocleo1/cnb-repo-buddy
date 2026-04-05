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
import { OpenapiCreateBranchForm } from '../../interfaces/openapi.createbranchform';
import { DieWebError } from '../../interfaces/die.weberror';

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description CreateBranchRes Success Response Type
 */
export type CreateBranchRes = unknown;

/**
 * @description CreateBranchError Error Response Type
 */
export type CreateBranchError = DieWebError;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-code:rw
* @tags Git
* @name createBranch
* @summary 创建新分支。Create a new branch based on a start point.
* @request post:/{repo}/-/git/branches

----------------------------------
* @param {string} arg0
* @param {OpenapiCreateBranchForm} arg1
* @param {RequestConfig} arg2 - Other reuqest params
*/
export async function createBranch(
  repo: string,
  create_branch_form: OpenapiCreateBranchForm,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<CreateBranchRes, CreateBranchError>> {
  return await fetch.request<CreateBranchRes, CreateBranchError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/git/branches`,
    _apiTag: '/{repo}/-/git/branches',
    method: 'post',
    data: create_branch_form
  });
}
