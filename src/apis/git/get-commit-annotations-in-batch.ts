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
 * @Source /{repo}/-/git/commit-annotations-in-batch
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { WebGetCommitAnnotationsInBatchForm } from '../../interfaces/web.getcommitannotationsinbatchform';
import { WebCommitAnnotationInBatch } from '../../interfaces/web.commitannotationinbatch';
import { DieWebError } from '../../interfaces/die.weberror';

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description GetCommitAnnotationsInBatchRes Success Response Type
 */
export type GetCommitAnnotationsInBatchRes = WebCommitAnnotationInBatch[];

/**
 * @description GetCommitAnnotationsInBatchError Error Response Type
 */
export type GetCommitAnnotationsInBatchError = DieWebError;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-code:r
* @tags Git
* @name getCommitAnnotationsInBatch
* @summary 查询指定 commit 的元数据。Get commit annotations in batch.
* @request post:/{repo}/-/git/commit-annotations-in-batch

----------------------------------
* @param {string} arg0
* @param {WebGetCommitAnnotationsInBatchForm} arg1
* @param {RequestConfig} arg2 - Other reuqest params
*/
export async function getCommitAnnotationsInBatch(
  repo: string,
  get_commit_annotations_form: WebGetCommitAnnotationsInBatchForm,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<GetCommitAnnotationsInBatchRes, GetCommitAnnotationsInBatchError>> {
  return await fetch.request<GetCommitAnnotationsInBatchRes, GetCommitAnnotationsInBatchError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/git/commit-annotations-in-batch`,
    _apiTag: '/{repo}/-/git/commit-annotations-in-batch',
    method: 'post',
    data: get_commit_annotations_form
  });
}
