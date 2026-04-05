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
 * @Source /{repo}/-/issues/{number}/labels
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { DieWebError } from '../../interfaces/die.weberror';

/**
 * @description deleteIssueLabels request params
 */
export interface DeleteIssueLabelsParams {
  /**
   * @description 不带.git后缀的仓库名称。格式：`组织名称/仓库名称`
   */
  repo: string;

  /**
   * @description Issue唯一标识编号。
   */
  number: number;
}

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description DeleteIssueLabelsRes Success Response Type
 */
export type DeleteIssueLabelsRes = unknown;

/**
 * @description DeleteIssueLabelsError Error Response Type
 */
export type DeleteIssueLabelsError = DieWebError;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-issue:rw
* @tags Issues
* @name deleteIssueLabels
* @summary 清空 issue 标签。Remove all labels from an issue.
* @request delete:/{repo}/-/issues/{number}/labels

----------------------------------
* @param {DeleteIssueLabelsParams} arg0 - deleteIssueLabels request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function deleteIssueLabels(
  { repo, number }: DeleteIssueLabelsParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<DeleteIssueLabelsRes, DeleteIssueLabelsError>> {
  return await fetch.request<DeleteIssueLabelsRes, DeleteIssueLabelsError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/issues/${number}/labels`,
    _apiTag: '/{repo}/-/issues/{number}/labels',
    method: 'delete'
  });
}
