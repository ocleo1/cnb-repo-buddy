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
 * @Source /{repo}/-/git/commit-annotations/{sha}
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { OpenapiPutCommitAnnotationsForm } from '../../interfaces/openapi.putcommitannotationsform';
import { DieWebError } from '../../interfaces/die.weberror';

/**
 * @description putCommitAnnotations request params
 */
export interface PutCommitAnnotationsParams {
  /**
   * @description 不带.git后缀的仓库名称。格式：`组织名称/仓库名称`
   */
  repo: string;

  /**
   * @description 提交的哈希值。
   */
  sha: string;
}

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description PutCommitAnnotationsRes Success Response Type
 */
export type PutCommitAnnotationsRes = unknown;

/**
 * @description PutCommitAnnotationsError Error Response Type
 */
export type PutCommitAnnotationsError = DieWebError;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-code:rw
* @tags Git
* @name putCommitAnnotations
* @summary 设定指定 commit 的元数据。Put commit annotations.
* @request put:/{repo}/-/git/commit-annotations/{sha}

----------------------------------
* @param {PutCommitAnnotationsParams} arg0 - putCommitAnnotations request params
* @param {OpenapiPutCommitAnnotationsForm} arg1
* @param {RequestConfig} arg2 - Other reuqest params
*/
export async function putCommitAnnotations(
  { repo, sha }: PutCommitAnnotationsParams,
  put_commit_annotations_form: OpenapiPutCommitAnnotationsForm,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<PutCommitAnnotationsRes, PutCommitAnnotationsError>> {
  return await fetch.request<PutCommitAnnotationsRes, PutCommitAnnotationsError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/git/commit-annotations/${sha}`,
    _apiTag: '/{repo}/-/git/commit-annotations/{sha}',
    method: 'put',
    data: put_commit_annotations_form
  });
}
