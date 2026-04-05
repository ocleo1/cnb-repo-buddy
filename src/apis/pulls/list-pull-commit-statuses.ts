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
 * @Source /{repo}/-/pulls/{number}/commit-statuses
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { ApiCommitStatuses } from '../../interfaces/api.commitstatuses';
import { DieWebError } from '../../interfaces/die.weberror';

/**
 * @description listPullCommitStatuses request params
 */
export interface ListPullCommitStatusesParams {
  /**
   * @description 不带.git后缀的仓库名称。格式：`组织名称/仓库名称`
   */
  repo: string;

  /**
   * @description Pull唯一标识编号。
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
 * @description ListPullCommitStatusesRes Success Response Type
 */
export type ListPullCommitStatusesRes = ApiCommitStatuses;

/**
 * @description ListPullCommitStatusesError Error Response Type
 */
export type ListPullCommitStatusesError = DieWebError;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-pr:r
* @tags Pulls
* @name listPullCommitStatuses
* @summary 查询 Pull Request 的状态检查
* @request get:/{repo}/-/pulls/{number}/commit-statuses

----------------------------------
* @param {ListPullCommitStatusesParams} arg0 - listPullCommitStatuses request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function listPullCommitStatuses(
  { repo, number }: ListPullCommitStatusesParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<ListPullCommitStatusesRes, ListPullCommitStatusesError>> {
  return await fetch.request<ListPullCommitStatusesRes, ListPullCommitStatusesError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/pulls/${number}/commit-statuses`,
    _apiTag: '/{repo}/-/pulls/{number}/commit-statuses',
    method: 'get'
  });
}
