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
 * @Source /{repo}/-/git/tags
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { ApiPostTagFrom } from '../../interfaces/api.posttagfrom';
import { ApiTag } from '../../interfaces/api.tag';
import { DieWebError } from '../../interfaces/die.weberror';

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description CreateTagRes Success Response Type
 */
export type CreateTagRes = ApiTag;

/**
 * @description CreateTagError Error Response Type
 */
export type CreateTagError = DieWebError;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-code:rw
* @tags Git
* @name createTag
* @summary 创建一个 tag。Create a tag.
* @request post:/{repo}/-/git/tags

----------------------------------
* @param {string} arg0
* @param {ApiPostTagFrom} arg1
* @param {RequestConfig} arg2 - Other reuqest params
*/
export async function createTag(
  repo: string,
  post_tag_form: ApiPostTagFrom,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<CreateTagRes, CreateTagError>> {
  return await fetch.request<CreateTagRes, CreateTagError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/git/tags`,
    _apiTag: '/{repo}/-/git/tags',
    method: 'post',
    data: post_tag_form
  });
}
