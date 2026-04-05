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
 * @Source /{repo}/-/git/archive-compare-changed-files/{base_head}
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { DieWebError } from '../../interfaces/die.weberror';

/**
 * @description getArchiveCompareChangedFiles request params
 */
export interface GetArchiveCompareChangedFilesParams {
  /**
   * @description 不带.git后缀的仓库名称。格式：`组织名称/仓库名称`
   */
  repo: string;

  /**
   * @description 用于Git比较操作的基准和头部分支或提交的SHA值。格式：`base...head`
   */
  base_head: string;
}

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description GetArchiveCompareChangedFilesRes Success Response Type
 */
export type GetArchiveCompareChangedFilesRes = unknown;

/**
 * @description GetArchiveCompareChangedFilesError Error Response Type
 */
export type GetArchiveCompareChangedFilesError = DieWebError;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-code:r
* @tags Git
* @name getArchiveCompareChangedFiles
* @summary 打包下载两次 ref 之间的变更文件。Download archive of changed files for a compare.
* @request get:/{repo}/-/git/archive-compare-changed-files/{base_head}

----------------------------------
* @param {GetArchiveCompareChangedFilesParams} arg0 - getArchiveCompareChangedFiles request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function getArchiveCompareChangedFiles(
  { repo, base_head }: GetArchiveCompareChangedFilesParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<GetArchiveCompareChangedFilesRes, GetArchiveCompareChangedFilesError>> {
  return await fetch.request<GetArchiveCompareChangedFilesRes, GetArchiveCompareChangedFilesError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/git/archive-compare-changed-files/${base_head}`,
    _apiTag: '/{repo}/-/git/archive-compare-changed-files/{base_head}',
    method: 'get'
  });
}
