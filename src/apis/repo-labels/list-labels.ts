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
 * @Source /{repo}/-/labels
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { ApiLabel } from '../../interfaces/api.label';
import { DieWebError } from '../../interfaces/die.weberror';

/**
 * @description listLabels request params
 */
export interface ListLabelsParams {
  /**
   * @description repo
   */
  repo: string;

  /**
   * @description pagination page number
   * @default 1
   */
  page?: number;

  /**
   * @description pagination page size
   * @default 10
   */
  page_size?: number;

  /**
   * @description label search key
   */
  keyword?: string;
}

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description ListLabelsRes Success Response Type
 */
export type ListLabelsRes = ApiLabel[];

/**
 * @description ListLabelsError Error Response Type
 */
export type ListLabelsError = DieWebError;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-notes:r
* @tags RepoLabels
* @name listLabels
* @summary 查询仓库的标签列表。List repository labels.
* @request get:/{repo}/-/labels

----------------------------------
* @param {ListLabelsParams} arg0 - listLabels request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function listLabels(
  { repo, ...query }: ListLabelsParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<ListLabelsRes, ListLabelsError>> {
  return await fetch.request<ListLabelsRes, ListLabelsError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/labels`,
    _apiTag: '/{repo}/-/labels',
    method: 'get',
    params: query
  });
}
