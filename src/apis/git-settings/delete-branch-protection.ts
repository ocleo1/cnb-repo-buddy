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
import { DieWebError } from '../../interfaces/die.weberror';

/**
 * @description deleteBranchProtection request params
 */
export interface DeleteBranchProtectionParams {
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
 * @description DeleteBranchProtectionRes Success Response Type
 */
export type DeleteBranchProtectionRes = unknown;

/**
 * @description DeleteBranchProtectionError Error Response Type
 */
export type DeleteBranchProtectionError = DieWebError;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-manage:rw
* @tags GitSettings
* @name deleteBranchProtection
* @summary 删除仓库保护分支规则。 Delete branch protection rule.
* @request delete:/{repo}/-/settings/branch-protections/{id}

----------------------------------
* @param {DeleteBranchProtectionParams} arg0 - deleteBranchProtection request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function deleteBranchProtection(
  { repo, id }: DeleteBranchProtectionParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<DeleteBranchProtectionRes, DeleteBranchProtectionError>> {
  return await fetch.request<DeleteBranchProtectionRes, DeleteBranchProtectionError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/settings/branch-protections/${id}`,
    _apiTag: '/{repo}/-/settings/branch-protections/{id}',
    method: 'delete'
  });
}
