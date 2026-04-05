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
import { ApiPutPullLabelsForm } from '../../interfaces/api.putpulllabelsform';
import { ApiLabel } from '../../interfaces/api.label';
import { DieWebError } from '../../interfaces/die.weberror';

/**
 * @description putPullLabels request params
 */
export interface PutPullLabelsParams {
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
 * @description PutPullLabelsRes Success Response Type
 */
export type PutPullLabelsRes = ApiLabel;

/**
 * @description PutPullLabelsError Error Response Type
 */
export type PutPullLabelsError = DieWebError;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-pr:rw
* @tags Pulls
* @name putPullLabels
* @summary 设置合并请求标签。Set the new labels for a pull.
* @request put:/{repo}/-/pulls/{number}/labels

----------------------------------
* @param {PutPullLabelsParams} arg0 - putPullLabels request params
* @param {ApiPutPullLabelsForm} arg1
* @param {RequestConfig} arg2 - Other reuqest params
*/
export async function putPullLabels(
  { repo, number }: PutPullLabelsParams,
  put_pull_labels_form: ApiPutPullLabelsForm,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<PutPullLabelsRes, PutPullLabelsError>> {
  return await fetch.request<PutPullLabelsRes, PutPullLabelsError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/pulls/${number}/labels`,
    _apiTag: '/{repo}/-/pulls/{number}/labels',
    method: 'put',
    data: put_pull_labels_form
  });
}
