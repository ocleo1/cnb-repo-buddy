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
 * @Source /{repo}/-/commit-assets/download/{commit_id}/{filename}
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';

/**
 * @description getCommitAssets request params
 */
export interface GetCommitAssetsParams {
  /**
   * @description 不带.git后缀的仓库名称。格式：`组织名称/仓库名称`
   */
  repo: string;

  /**
   * @description 提交的哈希值。
   */
  commit_id: string;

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
 * @description GetCommitAssetsRes Success Response Type
 */
export type GetCommitAssetsRes = unknown;

/**
 * @description GetCommitAssetsError Error Response Type
 */
export type GetCommitAssetsError = unknown;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-contents:r
* @tags Git
* @name getCommitAssets
* @summary 发起一个获取 commits 附件的请求， 302到有一定效期的下载地址。Get a request to fetch a commit assets and returns 302 redirect to the assets URL with specific valid time.
* @request get:/{repo}/-/commit-assets/download/{commit_id}/{filename}

----------------------------------
* @param {GetCommitAssetsParams} arg0 - getCommitAssets request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function getCommitAssets(
  { repo, commit_id, filename, ...query }: GetCommitAssetsParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<GetCommitAssetsRes, GetCommitAssetsError>> {
  return await fetch.request<GetCommitAssetsRes, GetCommitAssetsError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/commit-assets/download/${commit_id}/${filename}`,
    _apiTag: '/{repo}/-/commit-assets/download/{commit_id}/{filename}',
    method: 'get',
    params: query
  });
}
