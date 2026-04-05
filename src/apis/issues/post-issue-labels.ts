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
import { ApiPostIssueLabelsForm } from '../../interfaces/api.postissuelabelsform';
import { ApiLabel } from '../../interfaces/api.label';
import { DieWebError } from '../../interfaces/die.weberror';

/**
 * @description postIssueLabels request params
 */
export interface PostIssueLabelsParams {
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
 * @description PostIssueLabelsRes Success Response Type
 */
export type PostIssueLabelsRes = ApiLabel;

/**
 * @description PostIssueLabelsError Error Response Type
 */
export type PostIssueLabelsError = DieWebError;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-issue:rw
* @tags Issues
* @name postIssueLabels
* @summary 新增 issue 标签。Add labels to an issue.
* @request post:/{repo}/-/issues/{number}/labels

----------------------------------
* @param {PostIssueLabelsParams} arg0 - postIssueLabels request params
* @param {ApiPostIssueLabelsForm} arg1
* @param {RequestConfig} arg2 - Other reuqest params
*/
export async function postIssueLabels(
  { repo, number }: PostIssueLabelsParams,
  post_issue_labels_form: ApiPostIssueLabelsForm,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<PostIssueLabelsRes, PostIssueLabelsError>> {
  return await fetch.request<PostIssueLabelsRes, PostIssueLabelsError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/issues/${number}/labels`,
    _apiTag: '/{repo}/-/issues/{number}/labels',
    method: 'post',
    data: post_issue_labels_form
  });
}
