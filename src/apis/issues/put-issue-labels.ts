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
import { ApiPutIssueLabelsForm } from '../../interfaces/api.putissuelabelsform';
import { ApiLabel } from '../../interfaces/api.label';
import { DieWebError } from '../../interfaces/die.weberror';

/**
 * @description putIssueLabels request params
 */
export interface PutIssueLabelsParams {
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
 * @description PutIssueLabelsRes Success Response Type
 */
export type PutIssueLabelsRes = ApiLabel;

/**
 * @description PutIssueLabelsError Error Response Type
 */
export type PutIssueLabelsError = DieWebError;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-issue:rw
* @tags Issues
* @name putIssueLabels
* @summary 设置 issue 标签。 Set the new labels for an issue.
* @request put:/{repo}/-/issues/{number}/labels

----------------------------------
* @param {PutIssueLabelsParams} arg0 - putIssueLabels request params
* @param {ApiPutIssueLabelsForm} arg1
* @param {RequestConfig} arg2 - Other reuqest params
*/
export async function putIssueLabels(
  { repo, number }: PutIssueLabelsParams,
  put_issue_labels_form: ApiPutIssueLabelsForm,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<PutIssueLabelsRes, PutIssueLabelsError>> {
  return await fetch.request<PutIssueLabelsRes, PutIssueLabelsError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/issues/${number}/labels`,
    _apiTag: '/{repo}/-/issues/{number}/labels',
    method: 'put',
    data: put_issue_labels_form
  });
}
