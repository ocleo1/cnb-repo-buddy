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
 * @Source /{repo}/-/git/commit-assets/{sha1}/asset-upload-url
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { OpenapiPostCommitAssetUploadURLForm } from '../../interfaces/openapi.postcommitassetuploadurlform';
import { OpenapiCommitAssetUploadURL } from '../../interfaces/openapi.commitassetuploadurl';
import { DieWebError } from '../../interfaces/die.weberror';

/**
 * @description postCommitAssetUploadURL request params
 */
export interface PostCommitAssetUploadURLParams {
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
 * @description PostCommitAssetUploadURLRes Success Response Type
 */
export type PostCommitAssetUploadURLRes = OpenapiCommitAssetUploadURL;

/**
 * @description PostCommitAssetUploadURLError Error Response Type
 */
export type PostCommitAssetUploadURLError = DieWebError;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-code:rw
* @tags Git
* @name postCommitAssetUploadURL
* @summary 新增一个 commit 附件。Create a commit asset.
* @request post:/{repo}/-/git/commit-assets/{sha1}/asset-upload-url

----------------------------------
* @param {PostCommitAssetUploadURLParams} arg0 - postCommitAssetUploadURL request params
* @param {OpenapiPostCommitAssetUploadURLForm} arg1
* @param {RequestConfig} arg2 - Other reuqest params
*/
export async function postCommitAssetUploadURL(
  { repo, sha1 }: PostCommitAssetUploadURLParams,
  create_commit_asset_upload_url_form: OpenapiPostCommitAssetUploadURLForm,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<PostCommitAssetUploadURLRes, PostCommitAssetUploadURLError>> {
  return await fetch.request<PostCommitAssetUploadURLRes, PostCommitAssetUploadURLError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/git/commit-assets/${sha1}/asset-upload-url`,
    _apiTag: '/{repo}/-/git/commit-assets/{sha1}/asset-upload-url',
    method: 'post',
    data: create_commit_asset_upload_url_form
  });
}
