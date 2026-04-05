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
 * @Source /{repo}/-/git/commit-assets/{sha1}/{asset_id}
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { DieWebError } from '../../interfaces/die.weberror';

/**
 * @description deleteCommitAsset request params
 */
export interface DeleteCommitAssetParams {
  /**
   * @description 不带.git后缀的仓库名称。格式：`组织名称/仓库名称`
   */
  repo: string;

  /**
   * @description 提交的哈希值。
   */
  sha1: string;

  /**
   * @description 附件唯一标识符。
   */
  asset_id: string;
}

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description DeleteCommitAssetRes Success Response Type
 */
export type DeleteCommitAssetRes = unknown;

/**
 * @description DeleteCommitAssetError Error Response Type
 */
export type DeleteCommitAssetError = DieWebError;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-code:rw
* @tags Git
* @name deleteCommitAsset
* @summary 删除指定 commit 的附件。Delete commit asset.
* @request delete:/{repo}/-/git/commit-assets/{sha1}/{asset_id}

----------------------------------
* @param {DeleteCommitAssetParams} arg0 - deleteCommitAsset request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function deleteCommitAsset(
  { repo, sha1, asset_id }: DeleteCommitAssetParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<DeleteCommitAssetRes, DeleteCommitAssetError>> {
  return await fetch.request<DeleteCommitAssetRes, DeleteCommitAssetError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/git/commit-assets/${sha1}/${asset_id}`,
    _apiTag: '/{repo}/-/git/commit-assets/{sha1}/{asset_id}',
    method: 'delete'
  });
}
