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
 * @Source /{repo}/-/git/contents
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { ApiContent } from '../../interfaces/api.content';
import { DieWebError } from '../../interfaces/die.weberror';

/**
 * @description getContentWithoutPath request params
 */
export interface GetContentWithoutPathParams {
  /**
   * @description 不带.git后缀的仓库名称。格式：`组织名称/仓库名称`
   */
  repo: string;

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
 * @description GetContentWithoutPathRes Success Response Type
 */
export type GetContentWithoutPathRes = ApiContent;

/**
 * @description GetContentWithoutPathError Error Response Type
 */
export type GetContentWithoutPathError = DieWebError;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-code:r
* @tags Git
* @name getContentWithoutPath
* @summary 查询仓库文件和目录内容。List repository files and directories.
* @request get:/{repo}/-/git/contents

----------------------------------
* @param {GetContentWithoutPathParams} arg0 - getContentWithoutPath request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function getContentWithoutPath(
  { repo, ...query }: GetContentWithoutPathParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<GetContentWithoutPathRes, GetContentWithoutPathError>> {
  return await fetch.request<GetContentWithoutPathRes, GetContentWithoutPathError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/git/contents`,
    _apiTag: '/{repo}/-/git/contents',
    method: 'get',
    params: query
  });
}
