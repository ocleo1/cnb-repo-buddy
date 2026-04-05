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
 * @Source /{repo}/-/pulls/{number}/assignees/{assignee}
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { DieWebError } from '../../interfaces/die.weberror';

/**
 * @description canUserBeAssignedToPull request params
 */
export interface CanUserBeAssignedToPullParams {
  /**
   * @description 不带.git后缀的仓库名称。格式：`组织名称/仓库名称`
   */
  repo: string;

  /**
   * @description Pull唯一标识编号。
   */
  number: string;

  /**
   * @description 待检查的处理人用户名。
   */
  assignee: string;
}

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description CanUserBeAssignedToPullRes Success Response Type
 */
export type CanUserBeAssignedToPullRes = unknown;

/**
 * @description CanUserBeAssignedToPullError Error Response Type
 */
export type CanUserBeAssignedToPullError = DieWebError;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-pr:r
* @tags Pulls
* @name canUserBeAssignedToPull
* @summary 检查用户是否可以被添加到合并请求的处理人中。 Checks if a user can be assigned to a pull request.
* @request get:/{repo}/-/pulls/{number}/assignees/{assignee}

----------------------------------
* @param {CanUserBeAssignedToPullParams} arg0 - canUserBeAssignedToPull request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function canUserBeAssignedToPull(
  { repo, number, assignee }: CanUserBeAssignedToPullParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<CanUserBeAssignedToPullRes, CanUserBeAssignedToPullError>> {
  return await fetch.request<CanUserBeAssignedToPullRes, CanUserBeAssignedToPullError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/pulls/${number}/assignees/${assignee}`,
    _apiTag: '/{repo}/-/pulls/{number}/assignees/{assignee}',
    method: 'get'
  });
}
