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
 * @Source /{repo}/-/git/blobs
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { ApiPostBlobForm } from '../../interfaces/api.postblobform';
import { ApiBlob } from '../../interfaces/api.blob';
import { DieWebError } from '../../interfaces/die.weberror';

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description CreateBlobRes Success Response Type
 */
export type CreateBlobRes = ApiBlob;

/**
 * @description CreateBlobError Error Response Type
 */
export type CreateBlobError = DieWebError;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-code:rw
* @tags Git
* @name createBlob
* @summary 创建一个 blob。Create a blob.
* @request post:/{repo}/-/git/blobs

----------------------------------
* @param {string} arg0
* @param {ApiPostBlobForm} arg1
* @param {RequestConfig} arg2 - Other reuqest params
*/
export async function createBlob(
  repo: string,
  post_blob_form: ApiPostBlobForm,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<CreateBlobRes, CreateBlobError>> {
  return await fetch.request<CreateBlobRes, CreateBlobError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/git/blobs`,
    _apiTag: '/{repo}/-/git/blobs',
    method: 'post',
    data: post_blob_form
  });
}
