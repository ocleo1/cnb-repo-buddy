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
import { ApiPostPullLabelsForm } from '../../interfaces/api.postpulllabelsform';
import { ApiLabel } from '../../interfaces/api.label';
import { DieWebError } from '../../interfaces/die.weberror';

/**
 * @description postPullLabels request params
 */
export interface PostPullLabelsParams {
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
 * @description PostPullLabelsRes Success Response Type
 */
export type PostPullLabelsRes = ApiLabel;

/**
 * @description PostPullLabelsError Error Response Type
 */
export type PostPullLabelsError = DieWebError;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-pr:rw
* @tags Pulls
* @name postPullLabels
* @summary 新增合并请求标签。Add labels to a pull.
* @request post:/{repo}/-/pulls/{number}/labels

----------------------------------
* @param {PostPullLabelsParams} arg0 - postPullLabels request params
* @param {ApiPostPullLabelsForm} arg1
* @param {RequestConfig} arg2 - Other reuqest params
*/
export async function postPullLabels(
  { repo, number }: PostPullLabelsParams,
  post_pull_labels_form: ApiPostPullLabelsForm,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<PostPullLabelsRes, PostPullLabelsError>> {
  return await fetch.request<PostPullLabelsRes, PostPullLabelsError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/pulls/${number}/labels`,
    _apiTag: '/{repo}/-/pulls/{number}/labels',
    method: 'post',
    data: post_pull_labels_form
  });
}
