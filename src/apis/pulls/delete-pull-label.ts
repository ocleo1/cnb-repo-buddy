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
 * @Source /{repo}/-/pulls/{number}/labels/{name}
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { ApiLabel } from '../../interfaces/api.label';
import { DieWebError } from '../../interfaces/die.weberror';

/**
 * @description deletePullLabel request params
 */
export interface DeletePullLabelParams {
  /**
   * @description 不带.git后缀的仓库名称。格式：`组织名称/仓库名称`
   */
  repo: string;

  /**
   * @description Pull唯一标识编号。
   */
  number: string;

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
 * @description DeletePullLabelRes Success Response Type
 */
export type DeletePullLabelRes = ApiLabel;

/**
 * @description DeletePullLabelError Error Response Type
 */
export type DeletePullLabelError = DieWebError;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-pr:rw
* @tags Pulls
* @name deletePullLabel
* @summary 删除合并请求标签。Remove a label from a pull.
* @request delete:/{repo}/-/pulls/{number}/labels/{name}

----------------------------------
* @param {DeletePullLabelParams} arg0 - deletePullLabel request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function deletePullLabel(
  { repo, number, name }: DeletePullLabelParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<DeletePullLabelRes, DeletePullLabelError>> {
  return await fetch.request<DeletePullLabelRes, DeletePullLabelError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/pulls/${number}/labels/${name}`,
    _apiTag: '/{repo}/-/pulls/{number}/labels/{name}',
    method: 'delete'
  });
}
