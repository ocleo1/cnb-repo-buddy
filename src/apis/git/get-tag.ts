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
 * @Source /{repo}/-/git/tags/{tag}
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { ApiTag } from '../../interfaces/api.tag';
import { DieWebError } from '../../interfaces/die.weberror';

/**
 * @description getTag request params
 */
export interface GetTagParams {
  /**
   * @description 不带.git后缀的仓库名称。格式：`组织名称/仓库名称`
   */
  repo: string;

  /**
   * @description 标签名称。示例：`v1.0.0`
   */
  tag: string;
}

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description GetTagRes Success Response Type
 */
export type GetTagRes = ApiTag;

/**
 * @description GetTagError Error Response Type
 */
export type GetTagError = DieWebError;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-contents:r
* @tags Git
* @name getTag
* @summary 查询指定 tag。Get a tag.
* @request get:/{repo}/-/git/tags/{tag}

----------------------------------
* @param {GetTagParams} arg0 - getTag request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function getTag(
  { repo, tag }: GetTagParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<GetTagRes, GetTagError>> {
  return await fetch.request<GetTagRes, GetTagError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/git/tags/${tag}`,
    _apiTag: '/{repo}/-/git/tags/{tag}',
    method: 'get'
  });
}
