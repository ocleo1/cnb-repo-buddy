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
 * @Source /{repo}/-/git/commit-annotations/{sha}/{key}
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { DieWebError } from '../../interfaces/die.weberror';

/**
 * @description deleteCommitAnnotation request params
 */
export interface DeleteCommitAnnotationParams {
  /**
   * @description 不带.git后缀的仓库名称。格式：`组织名称/仓库名称`
   */
  repo: string;

  /**
   * @description 提交的哈希值。
   */
  sha: string;

  /**
   * @description 提交的元数据键名。
   */
  key: string;
}

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description DeleteCommitAnnotationRes Success Response Type
 */
export type DeleteCommitAnnotationRes = unknown;

/**
 * @description DeleteCommitAnnotationError Error Response Type
 */
export type DeleteCommitAnnotationError = DieWebError;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-code:rw
* @tags Git
* @name deleteCommitAnnotation
* @summary 删除指定 commit 的元数据。Delete commit annotation.
* @request delete:/{repo}/-/git/commit-annotations/{sha}/{key}

----------------------------------
* @param {DeleteCommitAnnotationParams} arg0 - deleteCommitAnnotation request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function deleteCommitAnnotation(
  { repo, sha, key }: DeleteCommitAnnotationParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<DeleteCommitAnnotationRes, DeleteCommitAnnotationError>> {
  return await fetch.request<DeleteCommitAnnotationRes, DeleteCommitAnnotationError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/git/commit-annotations/${sha}/${key}`,
    _apiTag: '/{repo}/-/git/commit-annotations/{sha}/{key}',
    method: 'delete'
  });
}
