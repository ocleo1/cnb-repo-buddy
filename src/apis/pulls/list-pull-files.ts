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
 * @Source /{repo}/-/pulls/{number}/files
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { ApiPullFile } from '../../interfaces/api.pullfile';
import { DieWebError } from '../../interfaces/die.weberror';

/**
 * @description listPullFiles request params
 */
export interface ListPullFilesParams {
  /**
   * @description 不带.git后缀的仓库名称。格式：`组织名称/仓库名称`
   */
  repo: string;

  /**
   * @description Pull唯一标识编号。
   */
  number: string;
}

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description ListPullFilesRes Success Response Type
 */
export type ListPullFilesRes = ApiPullFile[];

/**
 * @description ListPullFilesError Error Response Type
 */
export type ListPullFilesError = DieWebError;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-pr:r
* @tags Pulls
* @name listPullFiles
* @summary 查询指定合并请求的文件列表。Lists the files in a specified pull request.
* @request get:/{repo}/-/pulls/{number}/files

----------------------------------
* @param {ListPullFilesParams} arg0 - listPullFiles request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function listPullFiles(
  { repo, number }: ListPullFilesParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<ListPullFilesRes, ListPullFilesError>> {
  return await fetch.request<ListPullFilesRes, ListPullFilesError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/pulls/${number}/files`,
    _apiTag: '/{repo}/-/pulls/{number}/files',
    method: 'get'
  });
}
