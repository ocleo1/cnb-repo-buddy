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
 * @Source /{repo}/-/issues/{number}/labels/{name}
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { ApiLabel } from '../../interfaces/api.label';
import { DieWebError } from '../../interfaces/die.weberror';

/**
 * @description deleteIssueLabel request params
 */
export interface DeleteIssueLabelParams {
  /**
   * @description 不带.git后缀的仓库名称。格式：`组织名称/仓库名称`
   */
  repo: string;

  /**
   * @description Issue唯一标识编号。
   */
  number: number;

  /**
   * @description 标签名称。
   */
  name: string;
}

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description DeleteIssueLabelRes Success Response Type
 */
export type DeleteIssueLabelRes = ApiLabel;

/**
 * @description DeleteIssueLabelError Error Response Type
 */
export type DeleteIssueLabelError = DieWebError;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-issue:rw
* @tags Issues
* @name deleteIssueLabel
* @summary 删除 issue 标签。Remove a label from an issue.
* @request delete:/{repo}/-/issues/{number}/labels/{name}

----------------------------------
* @param {DeleteIssueLabelParams} arg0 - deleteIssueLabel request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function deleteIssueLabel(
  { repo, number, name }: DeleteIssueLabelParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<DeleteIssueLabelRes, DeleteIssueLabelError>> {
  return await fetch.request<DeleteIssueLabelRes, DeleteIssueLabelError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/issues/${number}/labels/${name}`,
    _apiTag: '/{repo}/-/issues/{number}/labels/{name}',
    method: 'delete'
  });
}
