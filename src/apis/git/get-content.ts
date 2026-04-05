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
 * @Source /{repo}/-/git/contents/{file_path}
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { ApiContent } from '../../interfaces/api.content';
import { DieWebError } from '../../interfaces/die.weberror';

/**
 * @description getContent request params
 */
export interface GetContentParams {
  /**
   * @description 不带.git后缀的仓库名称。格式：`组织名称/仓库名称`
   */
  repo: string;

  /**
   * @description 文件路径。
   */
  file_path: string;

  /**
   * @description 提交的哈希值或分支名称。
   */
  ref?: string;
}

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description GetContentRes Success Response Type
 */
export type GetContentRes = ApiContent;

/**
 * @description GetContentError Error Response Type
 */
export type GetContentError = DieWebError;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-code:r
* @tags Git
* @name getContent
* @summary 查询仓库文件列表或文件。List repository files or file.
* @request get:/{repo}/-/git/contents/{file_path}

----------------------------------
* @param {GetContentParams} arg0 - getContent request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function getContent(
  { repo, file_path, ...query }: GetContentParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<GetContentRes, GetContentError>> {
  return await fetch.request<GetContentRes, GetContentError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/git/contents/${file_path}`,
    _apiTag: '/{repo}/-/git/contents/{file_path}',
    method: 'get',
    params: query
  });
}
