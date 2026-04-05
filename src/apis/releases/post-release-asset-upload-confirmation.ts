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
 * @Source /{repo}/-/releases/{release_id}/asset-upload-confirmation/{upload_token}/{asset_path}
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { DieWebError } from '../../interfaces/die.weberror';

/**
 * @description postReleaseAssetUploadConfirmation request params
 */
export interface PostReleaseAssetUploadConfirmationParams {
  /**
   * @description 不带.git后缀的仓库名称。格式：`组织名称/仓库名称`
   */
  repo: string;

  /**
   * @description 版本唯一标识符。
   */
  release_id: string;

  /**
   * @description PostReleaseAssetUploadURL接口返回值verify_url字段提取的upload_token。
   */
  upload_token: string;

  /**
   * @description PostReleaseAssetUploadURL接口返回值verify_url字段提取的asset_path。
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
 * @description PostReleaseAssetUploadConfirmationRes Success Response Type
 */
export type PostReleaseAssetUploadConfirmationRes = unknown;

/**
 * @description PostReleaseAssetUploadConfirmationError Error Response Type
 */
export type PostReleaseAssetUploadConfirmationError = DieWebError;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-code:rw
* @tags Releases
* @name postReleaseAssetUploadConfirmation
* @summary 确认  release 附件上传完成。Confirm release asset upload.
* @request post:/{repo}/-/releases/{release_id}/asset-upload-confirmation/{upload_token}/{asset_path}

----------------------------------
* @param {PostReleaseAssetUploadConfirmationParams} arg0 - postReleaseAssetUploadConfirmation request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function postReleaseAssetUploadConfirmation(
  { repo, release_id, upload_token, asset_path, ...query }: PostReleaseAssetUploadConfirmationParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<PostReleaseAssetUploadConfirmationRes, PostReleaseAssetUploadConfirmationError>> {
  return await fetch.request<PostReleaseAssetUploadConfirmationRes, PostReleaseAssetUploadConfirmationError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/releases/${release_id}/asset-upload-confirmation/${upload_token}/${asset_path}`,
    _apiTag: '/{repo}/-/releases/{release_id}/asset-upload-confirmation/{upload_token}/{asset_path}',
    method: 'post',
    params: query
  });
}
