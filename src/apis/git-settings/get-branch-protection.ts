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
 * @Source /{repo}/-/settings/branch-protections/{id}
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { ApiBranchProtection } from '../../interfaces/api.branchprotection';
import { DieWebError } from '../../interfaces/die.weberror';

/**
 * @description getBranchProtection request params
 */
export interface GetBranchProtectionParams {
  /**
   * @description 不带.git后缀的仓库名称。格式：`组织名称/仓库名称`
   */
  repo: string;

  /**
   * @description 保护分支规则唯一标识符。
   */
  id: string;
}

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description GetBranchProtectionRes Success Response Type
 */
export type GetBranchProtectionRes = ApiBranchProtection;

/**
 * @description GetBranchProtectionError Error Response Type
 */
export type GetBranchProtectionError = DieWebError;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-manage:r
* @tags GitSettings
* @name getBranchProtection
* @summary 查询仓库保护分支规则。Get branch protection rule.
* @request get:/{repo}/-/settings/branch-protections/{id}

----------------------------------
* @param {GetBranchProtectionParams} arg0 - getBranchProtection request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function getBranchProtection(
  { repo, id }: GetBranchProtectionParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<GetBranchProtectionRes, GetBranchProtectionError>> {
  return await fetch.request<GetBranchProtectionRes, GetBranchProtectionError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/settings/branch-protections/${id}`,
    _apiTag: '/{repo}/-/settings/branch-protections/{id}',
    method: 'get'
  });
}
