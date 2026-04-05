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
 * @Source /{repo}/-/git/tag-annotations/{tag}
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { WebTagAnnotation } from '../../interfaces/web.tagannotation';
import { DieWebError } from '../../interfaces/die.weberror';

/**
 * @description getTagAnnotations request params
 */
export interface GetTagAnnotationsParams {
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
 * @description GetTagAnnotationsRes Success Response Type
 */
export type GetTagAnnotationsRes = WebTagAnnotation[];

/**
 * @description GetTagAnnotationsError Error Response Type
 */
export type GetTagAnnotationsError = DieWebError;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-contents:r
* @tags Git
* @name getTagAnnotations
* @summary 查询指定 tag 的元数据。Query the metadata of the specified tag.
* @request get:/{repo}/-/git/tag-annotations/{tag}

----------------------------------
* @param {GetTagAnnotationsParams} arg0 - getTagAnnotations request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function getTagAnnotations(
  { repo, tag }: GetTagAnnotationsParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<GetTagAnnotationsRes, GetTagAnnotationsError>> {
  return await fetch.request<GetTagAnnotationsRes, GetTagAnnotationsError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/git/tag-annotations/${tag}`,
    _apiTag: '/{repo}/-/git/tag-annotations/{tag}',
    method: 'get'
  });
}
