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
 * @Source /{repo}/-/releases/{release_id}/asset-upload-url
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { OpenapiPostReleaseAssetUploadURLForm } from '../../interfaces/openapi.postreleaseassetuploadurlform';
import { OpenapiReleaseAssetUploadURL } from '../../interfaces/openapi.releaseassetuploadurl';
import { DieWebError } from '../../interfaces/die.weberror';

/**
 * @description postReleaseAssetUploadURL request params
 */
export interface PostReleaseAssetUploadURLParams {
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
 * @description PostReleaseAssetUploadURLRes Success Response Type
 */
export type PostReleaseAssetUploadURLRes = OpenapiReleaseAssetUploadURL;

/**
 * @description PostReleaseAssetUploadURLError Error Response Type
 */
export type PostReleaseAssetUploadURLError = DieWebError;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-code:rw
* @tags Releases
* @name postReleaseAssetUploadURL
* @summary 新增一个 release 附件。Create a release asset.
* @request post:/{repo}/-/releases/{release_id}/asset-upload-url

----------------------------------
* @param {PostReleaseAssetUploadURLParams} arg0 - postReleaseAssetUploadURL request params
* @param {OpenapiPostReleaseAssetUploadURLForm} arg1
* @param {RequestConfig} arg2 - Other reuqest params
*/
export async function postReleaseAssetUploadURL(
  { repo, release_id }: PostReleaseAssetUploadURLParams,
  create_release_asset_upload_url_form: OpenapiPostReleaseAssetUploadURLForm,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<PostReleaseAssetUploadURLRes, PostReleaseAssetUploadURLError>> {
  return await fetch.request<PostReleaseAssetUploadURLRes, PostReleaseAssetUploadURLError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/releases/${release_id}/asset-upload-url`,
    _apiTag: '/{repo}/-/releases/{release_id}/asset-upload-url',
    method: 'post',
    data: create_release_asset_upload_url_form
  });
}
