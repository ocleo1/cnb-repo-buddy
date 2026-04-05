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
 * @Source /{repo}/-/files/{filePath}
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';

/**
 * @description deleteRepoFiles request params
 */
export interface DeleteRepoFilesParams {
  /**
   * @description 不带.git后缀的仓库名称。格式：`组织名称/仓库名称`
   */
  repo: string;

  /**
   * @description 文件访问链接的files后半部分，比如链接是 https://cnb.cool/cnb/feedback/-/files/abc/1234abcd/test.zip，filePath 就是 abc/1234abcd/test.zip。
   */
  filePath: string;
}

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description DeleteRepoFilesRes Success Response Type
 */
export type DeleteRepoFilesRes = unknown;

/**
 * @description DeleteRepoFilesError Error Response Type
 */
export type DeleteRepoFilesError = unknown;

/**
* @description 删除 UploadFiles 上传的附件
* 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-manage:rw
* @tags Pulls,Issues
* @name deleteRepoFiles
* @summary 删除 UploadFiles 上传的附件
* @request delete:/{repo}/-/files/{filePath}

----------------------------------
* @param {DeleteRepoFilesParams} arg0 - deleteRepoFiles request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function deleteRepoFiles(
  { repo, filePath }: DeleteRepoFilesParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<DeleteRepoFilesRes, DeleteRepoFilesError>> {
  return await fetch.request<DeleteRepoFilesRes, DeleteRepoFilesError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/files/${filePath}`,
    _apiTag: '/{repo}/-/files/{filePath}',
    method: 'delete'
  });
}
