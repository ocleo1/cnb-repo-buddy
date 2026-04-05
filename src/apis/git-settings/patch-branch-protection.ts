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
 * @description patchBranchProtection request params
 */
export interface PatchBranchProtectionParams {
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
 * @description PatchBranchProtectionRes Success Response Type
 */
export type PatchBranchProtectionRes = unknown;

/**
 * @description PatchBranchProtectionError Error Response Type
 */
export type PatchBranchProtectionError = DieWebError;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-manage:rw
* @tags GitSettings
* @name patchBranchProtection
* @summary 更新仓库保护分支规则。Update branch protection rule.
* @request patch:/{repo}/-/settings/branch-protections/{id}

----------------------------------
* @param {PatchBranchProtectionParams} arg0 - patchBranchProtection request params
* @param {ApiBranchProtection} arg1
* @param {RequestConfig} arg2 - Other reuqest params
*/
export async function patchBranchProtection(
  { repo, id }: PatchBranchProtectionParams,
  branch_protection_form: ApiBranchProtection,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<PatchBranchProtectionRes, PatchBranchProtectionError>> {
  return await fetch.request<PatchBranchProtectionRes, PatchBranchProtectionError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/settings/branch-protections/${id}`,
    _apiTag: '/{repo}/-/settings/branch-protections/{id}',
    method: 'patch',
    data: branch_protection_form
  });
}
