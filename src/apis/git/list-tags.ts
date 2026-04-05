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
import { ApiTag } from '../../interfaces/api.tag';
import { DieWebError } from '../../interfaces/die.weberror';

/**
 * @description listTags request params
 */
export interface ListTagsParams {
  /**
   * @description 不带.git后缀的仓库名称。格式：`组织名称/仓库名称`
   */
  repo: string;

  /**
   * @description 分页页码。
   * @default 1
   */
  page?: number;

  /**
   * @description 分页页大小。
   * @default 10
   */
  page_size?: number;
}

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description ListTagsRes Success Response Type
 */
export type ListTagsRes = ApiTag[];

/**
 * @description ListTagsError Error Response Type
 */
export type ListTagsError = DieWebError;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-contents:r
* @tags Git
* @name listTags
* @summary 查询 tag 列表。List tags.
* @request get:/{repo}/-/git/tags

----------------------------------
* @param {ListTagsParams} arg0 - listTags request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function listTags(
  { repo, ...query }: ListTagsParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<ListTagsRes, ListTagsError>> {
  return await fetch.request<ListTagsRes, ListTagsError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/git/tags`,
    _apiTag: '/{repo}/-/git/tags',
    method: 'get',
    params: query
  });
}
