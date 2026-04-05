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
import { DieWebError } from '../../interfaces/die.weberror';

/**
 * @description deleteTag request params
 */
export interface DeleteTagParams {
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
 * @description DeleteTagRes Success Response Type
 */
export type DeleteTagRes = unknown;

/**
 * @description DeleteTagError Error Response Type
 */
export type DeleteTagError = DieWebError;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-contents:rw
* @tags Git
* @name deleteTag
* @summary 删除指定 tag。Delete the specified tag.
* @request delete:/{repo}/-/git/tags/{tag}

----------------------------------
* @param {DeleteTagParams} arg0 - deleteTag request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function deleteTag(
  { repo, tag }: DeleteTagParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<DeleteTagRes, DeleteTagError>> {
  return await fetch.request<DeleteTagRes, DeleteTagError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/git/tags/${tag}`,
    _apiTag: '/{repo}/-/git/tags/{tag}',
    method: 'delete'
  });
}
