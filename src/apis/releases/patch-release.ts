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
 * @Source /{repo}/-/releases/{release_id}
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { OpenapiPatchReleaseForm } from '../../interfaces/openapi.patchreleaseform';
import { DieWebError } from '../../interfaces/die.weberror';

/**
 * @description patchRelease request params
 */
export interface PatchReleaseParams {
  /**
   * @description 不带.git后缀的仓库名称。格式：`组织名称/仓库名称`
   */
  repo: string;

  /**
   * @description 版本唯一标识符。
   */
  release_id: string;
}

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description PatchReleaseRes Success Response Type
 */
export type PatchReleaseRes = unknown;

/**
 * @description PatchReleaseError Error Response Type
 */
export type PatchReleaseError = DieWebError;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-code:rw
* @tags Releases
* @name patchRelease
* @summary 更新 release。Update a release.
* @request patch:/{repo}/-/releases/{release_id}

----------------------------------
* @param {PatchReleaseParams} arg0 - patchRelease request params
* @param {OpenapiPatchReleaseForm} arg1
* @param {RequestConfig} arg2 - Other reuqest params
*/
export async function patchRelease(
  { repo, release_id }: PatchReleaseParams,
  patch_release_form: OpenapiPatchReleaseForm,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<PatchReleaseRes, PatchReleaseError>> {
  return await fetch.request<PatchReleaseRes, PatchReleaseError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/releases/${release_id}`,
    _apiTag: '/{repo}/-/releases/{release_id}',
    method: 'patch',
    data: patch_release_form
  });
}
