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
import { OpenapiPutTagAnnotationsForm } from '../../interfaces/openapi.puttagannotationsform';
import { DieWebError } from '../../interfaces/die.weberror';

/**
 * @description putTagAnnotations request params
 */
export interface PutTagAnnotationsParams {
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
 * @description PutTagAnnotationsRes Success Response Type
 */
export type PutTagAnnotationsRes = unknown;

/**
 * @description PutTagAnnotationsError Error Response Type
 */
export type PutTagAnnotationsError = DieWebError;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-contents:rw
* @tags Git
* @name putTagAnnotations
* @summary 设定指定 tag 的元数据。Set the metadata of the specified tag.
* @request put:/{repo}/-/git/tag-annotations/{tag}

----------------------------------
* @param {PutTagAnnotationsParams} arg0 - putTagAnnotations request params
* @param {OpenapiPutTagAnnotationsForm} arg1
* @param {RequestConfig} arg2 - Other reuqest params
*/
export async function putTagAnnotations(
  { repo, tag }: PutTagAnnotationsParams,
  put_tag_annotations_form: OpenapiPutTagAnnotationsForm,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<PutTagAnnotationsRes, PutTagAnnotationsError>> {
  return await fetch.request<PutTagAnnotationsRes, PutTagAnnotationsError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/git/tag-annotations/${tag}`,
    _apiTag: '/{repo}/-/git/tag-annotations/{tag}',
    method: 'put',
    data: put_tag_annotations_form
  });
}
