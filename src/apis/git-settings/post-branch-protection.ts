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
 * @Source /{repo}/-/settings/branch-protections
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { ApiBranchProtection } from '../../interfaces/api.branchprotection';
import { DieWebError } from '../../interfaces/die.weberror';

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description PostBranchProtectionRes Success Response Type
 */
export type PostBranchProtectionRes = unknown;

/**
 * @description PostBranchProtectionError Error Response Type
 */
export type PostBranchProtectionError = DieWebError;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-manage:rw
* @tags GitSettings
* @name postBranchProtection
* @summary 新增仓库保护分支规则。Create branch protection rule.
* @request post:/{repo}/-/settings/branch-protections

----------------------------------
* @param {string} arg0
* @param {ApiBranchProtection} arg1
* @param {RequestConfig} arg2 - Other reuqest params
*/
export async function postBranchProtection(
  repo: string,
  branch_protection_form: ApiBranchProtection,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<PostBranchProtectionRes, PostBranchProtectionError>> {
  return await fetch.request<PostBranchProtectionRes, PostBranchProtectionError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/settings/branch-protections`,
    _apiTag: '/{repo}/-/settings/branch-protections',
    method: 'post',
    data: branch_protection_form
  });
}
