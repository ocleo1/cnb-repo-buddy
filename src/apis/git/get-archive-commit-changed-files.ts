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
 * @Source /{repo}/-/git/archive-commit-changed-files/{sha1}
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { DieWebError } from '../../interfaces/die.weberror';

/**
 * @description getArchiveCommitChangedFiles request params
 */
export interface GetArchiveCommitChangedFilesParams {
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
 * @description GetArchiveCommitChangedFilesRes Success Response Type
 */
export type GetArchiveCommitChangedFilesRes = unknown;

/**
 * @description GetArchiveCommitChangedFilesError Error Response Type
 */
export type GetArchiveCommitChangedFilesError = DieWebError;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-code:r
* @tags Git
* @name getArchiveCommitChangedFiles
* @summary 打包下载 commit 变更文件。Download archive of changed files for a commit.
* @request get:/{repo}/-/git/archive-commit-changed-files/{sha1}

----------------------------------
* @param {GetArchiveCommitChangedFilesParams} arg0 - getArchiveCommitChangedFiles request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function getArchiveCommitChangedFiles(
  { repo, sha1 }: GetArchiveCommitChangedFilesParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<GetArchiveCommitChangedFilesRes, GetArchiveCommitChangedFilesError>> {
  return await fetch.request<GetArchiveCommitChangedFilesRes, GetArchiveCommitChangedFilesError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/git/archive-commit-changed-files/${sha1}`,
    _apiTag: '/{repo}/-/git/archive-commit-changed-files/{sha1}',
    method: 'get'
  });
}
