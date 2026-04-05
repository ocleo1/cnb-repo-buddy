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
 * @description ListBranchProtectionsRes Success Response Type
 */
export type ListBranchProtectionsRes = ApiBranchProtection[];

/**
 * @description ListBranchProtectionsError Error Response Type
 */
export type ListBranchProtectionsError = DieWebError;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-manage:r
* @tags GitSettings
* @name listBranchProtections
* @summary 查询仓库保护分支规则列表。List branch protection rules.
* @request get:/{repo}/-/settings/branch-protections

----------------------------------
* @param {string} arg0
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function listBranchProtections(
  repo: string,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<ListBranchProtectionsRes, ListBranchProtectionsError>> {
  return await fetch.request<ListBranchProtectionsRes, ListBranchProtectionsError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/settings/branch-protections`,
    _apiTag: '/{repo}/-/settings/branch-protections',
    method: 'get'
  });
}
