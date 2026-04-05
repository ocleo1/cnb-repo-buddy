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
import { ApiPostLabelForm } from '../../interfaces/api.postlabelform';
import { ApiLabel } from '../../interfaces/api.label';
import { DieWebError } from '../../interfaces/die.weberror';

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description PostLabelRes Success Response Type
 */
export type PostLabelRes = ApiLabel;

/**
 * @description PostLabelError Error Response Type
 */
export type PostLabelError = DieWebError;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-notes:rw
* @tags RepoLabels
* @name postLabel
* @summary 创建一个 标签。Create a label.
* @request post:/{repo}/-/labels

----------------------------------
* @param {string} arg0
* @param {ApiPostLabelForm} arg1
* @param {RequestConfig} arg2 - Other reuqest params
*/
export async function postLabel(
  repo: string,
  post_label_form: ApiPostLabelForm,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<PostLabelRes, PostLabelError>> {
  return await fetch.request<PostLabelRes, PostLabelError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/labels`,
    _apiTag: '/{repo}/-/labels',
    method: 'post',
    data: post_label_form
  });
}
