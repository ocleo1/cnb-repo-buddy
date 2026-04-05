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
 * @Source /{repo}/-/releases/download/{tag}/{filename}
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';

/**
 * @description getReleasesAsset request params
 */
export interface GetReleasesAssetParams {
  /**
   * @description 不带.git后缀的仓库名称。格式：`组织名称/仓库名称`
   */
  repo: string;

  /**
   * @description 标签名称。示例：`v1.0.0`
   */
  tag: string;

  /**
   * @description 文件名称。示例：`test.png`
   */
  filename: string;

  /**
   * @description 是否可以下载，true表示302的下载地址有效期12小时，最多下载10次。
   * @default false
   */
  share?: boolean;
}

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description GetReleasesAssetRes Success Response Type
 */
export type GetReleasesAssetRes = unknown;

/**
 * @description GetReleasesAssetError Error Response Type
 */
export type GetReleasesAssetError = unknown;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-contents:r
* @tags Releases
* @name getReleasesAsset
* @summary 发起一个获取 release 附件的请求， 302到有一定效期的下载地址。Get a request to fetch a release assets and returns 302 redirect to the assets URL with specific valid time.
* @request get:/{repo}/-/releases/download/{tag}/{filename}

----------------------------------
* @param {GetReleasesAssetParams} arg0 - getReleasesAsset request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function getReleasesAsset(
  { repo, tag, filename, ...query }: GetReleasesAssetParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<GetReleasesAssetRes, GetReleasesAssetError>> {
  return await fetch.request<GetReleasesAssetRes, GetReleasesAssetError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/releases/download/${tag}/${filename}`,
    _apiTag: '/{repo}/-/releases/download/{tag}/{filename}',
    method: 'get',
    params: query
  });
}
