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
 * @Source /{repo}/-/git/tag-annotations/{tag_with_key}
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { DieWebError } from '../../interfaces/die.weberror';

/**
 * @description deleteTagAnnotation request params
 */
export interface DeleteTagAnnotationParams {
  /**
   * @description 不带.git后缀的仓库名称。格式：`组织名称/仓库名称`
   */
  repo: string;

  /**
   * @description tag元数据名称。格式：`标签名称/元数据key`
   */
  tag_with_key: string;
}

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description DeleteTagAnnotationRes Success Response Type
 */
export type DeleteTagAnnotationRes = unknown;

/**
 * @description DeleteTagAnnotationError Error Response Type
 */
export type DeleteTagAnnotationError = DieWebError;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-contents:rw
* @tags Git
* @name deleteTagAnnotation
* @summary 删除指定 tag 的元数据。Delete the metadata of the specified tag.
* @request delete:/{repo}/-/git/tag-annotations/{tag_with_key}

----------------------------------
* @param {DeleteTagAnnotationParams} arg0 - deleteTagAnnotation request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function deleteTagAnnotation(
  { repo, tag_with_key }: DeleteTagAnnotationParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<DeleteTagAnnotationRes, DeleteTagAnnotationError>> {
  return await fetch.request<DeleteTagAnnotationRes, DeleteTagAnnotationError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/git/tag-annotations/${tag_with_key}`,
    _apiTag: '/{repo}/-/git/tag-annotations/{tag_with_key}',
    method: 'delete'
  });
}
