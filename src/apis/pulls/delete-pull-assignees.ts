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
 * @Source /{repo}/-/pulls/{number}/assignees
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { ApiDeletePullAssigneesForm } from '../../interfaces/api.deletepullassigneesform';
import { ApiPull } from '../../interfaces/api.pull';
import { DieWebError } from '../../interfaces/die.weberror';

/**
 * @description deletePullAssignees request params
 */
export interface DeletePullAssigneesParams {
  /**
   * @description 不带.git后缀的仓库名称。格式：`组织名称/仓库名称`
   */
  repo: string;

  /**
   * @description Pull唯一标识编号。
   */
  number: string;
}

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description DeletePullAssigneesRes Success Response Type
 */
export type DeletePullAssigneesRes = ApiPull;

/**
 * @description DeletePullAssigneesError Error Response Type
 */
export type DeletePullAssigneesError = DieWebError;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-pr:rw
* @tags Pulls
* @name deletePullAssignees
* @summary 删除合并请求中的处理人 Removes one or more assignees from a pull request.
* @request delete:/{repo}/-/pulls/{number}/assignees

----------------------------------
* @param {DeletePullAssigneesParams} arg0 - deletePullAssignees request params
* @param {ApiDeletePullAssigneesForm} arg1
* @param {RequestConfig} arg2 - Other reuqest params
*/
export async function deletePullAssignees(
  { repo, number }: DeletePullAssigneesParams,
  delete_pull_assignees_form: ApiDeletePullAssigneesForm,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<DeletePullAssigneesRes, DeletePullAssigneesError>> {
  return await fetch.request<DeletePullAssigneesRes, DeletePullAssigneesError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/pulls/${number}/assignees`,
    _apiTag: '/{repo}/-/pulls/{number}/assignees',
    method: 'delete',
    data: delete_pull_assignees_form
  });
}
