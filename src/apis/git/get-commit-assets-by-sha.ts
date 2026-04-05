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
 * @Source /{repo}/-/git/commit-assets/{sha1}
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { ApiCommitAsset } from '../../interfaces/api.commitasset';
import { DieWebError } from '../../interfaces/die.weberror';

/**
 * @description getCommitAssetsBySha request params
 */
export interface GetCommitAssetsByShaParams {
  /**
   * @description 不带.git后缀的仓库名称。格式：`组织名称/仓库名称`
   */
  repo: string;

  /**
   * @description 提交的哈希值。
   */
  sha1: string;
}

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description GetCommitAssetsByShaRes Success Response Type
 */
export type GetCommitAssetsByShaRes = ApiCommitAsset[];

/**
 * @description GetCommitAssetsByShaError Error Response Type
 */
export type GetCommitAssetsByShaError = DieWebError;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-code:r
* @tags Git
* @name getCommitAssetsBySha
* @summary 查询指定 commit 的附件。List commit assets.
* @request get:/{repo}/-/git/commit-assets/{sha1}

----------------------------------
* @param {GetCommitAssetsByShaParams} arg0 - getCommitAssetsBySha request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function getCommitAssetsBySha(
  { repo, sha1 }: GetCommitAssetsByShaParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<GetCommitAssetsByShaRes, GetCommitAssetsByShaError>> {
  return await fetch.request<GetCommitAssetsByShaRes, GetCommitAssetsByShaError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/git/commit-assets/${sha1}`,
    _apiTag: '/{repo}/-/git/commit-assets/{sha1}',
    method: 'get'
  });
}
