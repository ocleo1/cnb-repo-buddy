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
 * @Source /{repo}/-/git/commit-assets/{sha1}/asset-upload-confirmation/{upload_token}/{asset_path}
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { DieWebError } from '../../interfaces/die.weberror';

/**
 * @description postCommitAssetUploadConfirmation request params
 */
export interface PostCommitAssetUploadConfirmationParams {
  /**
   * @description 不带.git后缀的仓库名称。格式：`组织名称/仓库名称`
   */
  repo: string;

  /**
   * @description 提交的哈希值。
   */
  sha1: string;

  /**
   * @description PostCommitAssetUploadURL接口返回值verify_url字段提取的upload_token。
   */
  upload_token: string;

  /**
   * @description PostCommitAssetUploadURL接口返回值verify_url字段提取的asset_path。
   */
  asset_path: string;

  /**
   * @description 附件保持的天数。0 表示永久，最大不能超过 180 天
   */
  ttl?: number;
}

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description PostCommitAssetUploadConfirmationRes Success Response Type
 */
export type PostCommitAssetUploadConfirmationRes = unknown;

/**
 * @description PostCommitAssetUploadConfirmationError Error Response Type
 */
export type PostCommitAssetUploadConfirmationError = DieWebError;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-code:rw
* @tags Git
* @name postCommitAssetUploadConfirmation
* @summary 确认 commit 附件上传完成。Confirm commit asset upload.
* @request post:/{repo}/-/git/commit-assets/{sha1}/asset-upload-confirmation/{upload_token}/{asset_path}

----------------------------------
* @param {PostCommitAssetUploadConfirmationParams} arg0 - postCommitAssetUploadConfirmation request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function postCommitAssetUploadConfirmation(
  { repo, sha1, upload_token, asset_path, ...query }: PostCommitAssetUploadConfirmationParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<PostCommitAssetUploadConfirmationRes, PostCommitAssetUploadConfirmationError>> {
  return await fetch.request<PostCommitAssetUploadConfirmationRes, PostCommitAssetUploadConfirmationError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/git/commit-assets/${sha1}/asset-upload-confirmation/${upload_token}/${asset_path}`,
    _apiTag: '/{repo}/-/git/commit-assets/{sha1}/asset-upload-confirmation/{upload_token}/{asset_path}',
    method: 'post',
    params: query
  });
}
