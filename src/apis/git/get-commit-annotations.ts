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
import { WebCommitAnnotation } from '../../interfaces/web.commitannotation';
import { DieWebError } from '../../interfaces/die.weberror';

/**
 * @description getCommitAnnotations request params
 */
export interface GetCommitAnnotationsParams {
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
 * @description GetCommitAnnotationsRes Success Response Type
 */
export type GetCommitAnnotationsRes = WebCommitAnnotation[];

/**
 * @description GetCommitAnnotationsError Error Response Type
 */
export type GetCommitAnnotationsError = DieWebError;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-code:r
* @tags Git
* @name getCommitAnnotations
* @summary 查询指定 commit 的元数据。Get commit annotations.
* @request get:/{repo}/-/git/commit-annotations/{sha}

----------------------------------
* @param {GetCommitAnnotationsParams} arg0 - getCommitAnnotations request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function getCommitAnnotations(
  { repo, sha }: GetCommitAnnotationsParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<GetCommitAnnotationsRes, GetCommitAnnotationsError>> {
  return await fetch.request<GetCommitAnnotationsRes, GetCommitAnnotationsError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/git/commit-annotations/${sha}`,
    _apiTag: '/{repo}/-/git/commit-annotations/{sha}',
    method: 'get'
  });
}
