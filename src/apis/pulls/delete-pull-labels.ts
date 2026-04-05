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
 * @Source /{repo}/-/pulls/{number}/labels
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { DieWebError } from '../../interfaces/die.weberror';

/**
 * @description deletePullLabels request params
 */
export interface DeletePullLabelsParams {
  /**
   * @description 不带.git后缀的仓库名称。格式：`组织名称/仓库名称`
   */
  repo: string;

  /**
   * @description Pull唯一标识编号。
   */
  number: string;
}

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description DeletePullLabelsRes Success Response Type
 */
export type DeletePullLabelsRes = unknown;

/**
 * @description DeletePullLabelsError Error Response Type
 */
export type DeletePullLabelsError = DieWebError;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-pr:rw
* @tags Pulls
* @name deletePullLabels
* @summary 清空合并请求标签。Remove all labels from a pull.
* @request delete:/{repo}/-/pulls/{number}/labels

----------------------------------
* @param {DeletePullLabelsParams} arg0 - deletePullLabels request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function deletePullLabels(
  { repo, number }: DeletePullLabelsParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<DeletePullLabelsRes, DeletePullLabelsError>> {
  return await fetch.request<DeletePullLabelsRes, DeletePullLabelsError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/pulls/${number}/labels`,
    _apiTag: '/{repo}/-/pulls/{number}/labels',
    method: 'delete'
  });
}
