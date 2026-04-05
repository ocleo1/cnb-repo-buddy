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
 * @Source /{repo}/-/git/raw/{ref_with_path}
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { DieWebError } from '../../interfaces/die.weberror';

/**
 * @description getRaw request params
 */
export interface GetRawParams {
  /**
   * @description 不带.git后缀的仓库名称。格式：`组织名称/仓库名称`
   */
  repo: string;

  /**
   * @description 包含路径的Git引用。格式：`分支名/文件路径`,`标签名/文件路径`,`提交哈希/文件路径`
   */
  ref_with_path: string;

  /**
   * @description 获得文件内容大小限制（字节），0表示使用gitConfig.RawFileLimitInByte配置值。
   * @default 0
   */
  max_in_byte?: number;
}

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description GetRawRes Success Response Type
 */
export type GetRawRes = any;

/**
 * @description GetRawError Error Response Type
 */
export type GetRawError = DieWebError;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-code:r
* @tags Git
* @name getRaw
* @summary 获得仓库指定文件内容
* @request get:/{repo}/-/git/raw/{ref_with_path}

----------------------------------
* @param {GetRawParams} arg0 - getRaw request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function getRaw(
  { repo, ref_with_path, ...query }: GetRawParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<GetRawRes, GetRawError>> {
  return await fetch.request<GetRawRes, GetRawError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/git/raw/${ref_with_path}`,
    _apiTag: '/{repo}/-/git/raw/{ref_with_path}',
    method: 'get',
    params: query
  });
}
