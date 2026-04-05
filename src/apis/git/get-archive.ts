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
 * @Source /{repo}/-/git/archive/{ref_with_path}
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { DieWebError } from '../../interfaces/die.weberror';

/**
 * @description getArchive request params
 */
export interface GetArchiveParams {
  /**
   * @description 不带.git后缀的仓库名称。格式：`组织名称/仓库名称`
   */
  repo: string;

  /**
   * @description 包含路径的Git引用。格式：`分支名`,`标签名`,`提交哈希`,`分支名/文件路径`,`标签名/文件路径`,`提交哈希/文件路径`
   */
  ref_with_path: string;
}

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description GetArchiveRes Success Response Type
 */
export type GetArchiveRes = unknown;

/**
 * @description GetArchiveError Error Response Type
 */
export type GetArchiveError = DieWebError;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-code:r
* @tags Git
* @name getArchive
* @summary 下载仓库内容
* @request get:/{repo}/-/git/archive/{ref_with_path}

----------------------------------
* @param {GetArchiveParams} arg0 - getArchive request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function getArchive(
  { repo, ref_with_path }: GetArchiveParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<GetArchiveRes, GetArchiveError>> {
  return await fetch.request<GetArchiveRes, GetArchiveError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/git/archive/${ref_with_path}`,
    _apiTag: '/{repo}/-/git/archive/{ref_with_path}',
    method: 'get'
  });
}
