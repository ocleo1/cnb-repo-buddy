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
 * @description getFiles request params
 */
export interface GetFilesParams {
  /**
   * @description 仓库路径
   */
  repo: string;

  /**
   * @description 文件路径，如果完整文件路径是 https://cnb.cool/cnb/feedback/-/files/path/to/file.txt，则 filePath 是 path/to/file.txt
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
 * @description GetFilesRes Success Response Type
 */
export type GetFilesRes = unknown;

/**
 * @description GetFilesError Error Response Type
 */
export type GetFilesError = unknown;

/**
* @description 注意：后续版本该接口可能将被移出 Assets 分类
* 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-contents:r
* @tags Assets,Pulls,Issues
* @name getFiles
* @summary 获取 issue 文件或合并请求文件的请求，返回文件二进制内容。Request to retrieve file of issues and pull requests, returns binary content.
* @request get:/{repo}/-/files/{filePath}

----------------------------------
* @param {GetFilesParams} arg0 - getFiles request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function getFiles(
  { repo, filePath }: GetFilesParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<GetFilesRes, GetFilesError>> {
  return await fetch.request<GetFilesRes, GetFilesError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/files/${filePath}`,
    _apiTag: '/{repo}/-/files/{filePath}',
    method: 'get'
  });
}
