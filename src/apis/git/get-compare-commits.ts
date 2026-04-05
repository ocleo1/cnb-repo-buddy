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
 * @Source /{repo}/-/git/compare/{base_head}
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { ApiCompareResponse } from '../../interfaces/api.compareresponse';
import { DieWebError } from '../../interfaces/die.weberror';

/**
 * @description getCompareCommits request params
 */
export interface GetCompareCommitsParams {
  /**
   * @description 不带.git后缀的仓库名称。格式：`组织名称/仓库名称`
   */
  repo: string;

  /**
   * @description 用于Git比较操作的基准和头部分支或提交的SHA值。格式：`base...head`
   */
  base_head: string;
}

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description GetCompareCommitsRes Success Response Type
 */
export type GetCompareCommitsRes = ApiCompareResponse;

/**
 * @description GetCompareCommitsError Error Response Type
 */
export type GetCompareCommitsError = DieWebError;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-code:r
* @tags Git
* @name getCompareCommits
* @summary 比较两个提交、分支或标签之间差异的接口。Compare two commits, branches, or tags.
* @request get:/{repo}/-/git/compare/{base_head}

----------------------------------
* @param {GetCompareCommitsParams} arg0 - getCompareCommits request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function getCompareCommits(
  { repo, base_head }: GetCompareCommitsParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<GetCompareCommitsRes, GetCompareCommitsError>> {
  return await fetch.request<GetCompareCommitsRes, GetCompareCommitsError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/git/compare/${base_head}`,
    _apiTag: '/{repo}/-/git/compare/{base_head}',
    method: 'get'
  });
}
