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
 * @Source /{repo}/-/git/commits/{ref}
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { ApiCommit } from '../../interfaces/api.commit';
import { DieWebError } from '../../interfaces/die.weberror';

/**
 * @description getCommit request params
 */
export interface GetCommitParams {
  /**
   * @description 不带.git后缀的仓库名称。格式：`组织名称/仓库名称`
   */
  repo: string;

  /**
   * @description 提交的哈希值或分支名称。
   */
  ref: string;
}

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description GetCommitRes Success Response Type
 */
export type GetCommitRes = ApiCommit;

/**
 * @description GetCommitError Error Response Type
 */
export type GetCommitError = DieWebError;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-code:r
* @tags Git
* @name getCommit
* @summary 查询指定 commit。Get a commit.
* @request get:/{repo}/-/git/commits/{ref}

----------------------------------
* @param {GetCommitParams} arg0 - getCommit request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function getCommit(
  { repo, ref }: GetCommitParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<GetCommitRes, GetCommitError>> {
  return await fetch.request<GetCommitRes, GetCommitError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/git/commits/${ref}`,
    _apiTag: '/{repo}/-/git/commits/{ref}',
    method: 'get'
  });
}
