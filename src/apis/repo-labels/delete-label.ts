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
 * @Source /{repo}/-/labels/{name}
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { DieWebError } from '../../interfaces/die.weberror';

/**
 * @description deleteLabel request params
 */
export interface DeleteLabelParams {
  /**
   * @description repo
   */
  repo: string;

  /**
   * @description label name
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
 * @description DeleteLabelRes Success Response Type
 */
export type DeleteLabelRes = unknown;

/**
 * @description DeleteLabelError Error Response Type
 */
export type DeleteLabelError = DieWebError;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-notes:rw
* @tags RepoLabels
* @name deleteLabel
* @summary 删除指定的仓库标签。Delete the specified repository label.
* @request delete:/{repo}/-/labels/{name}

----------------------------------
* @param {DeleteLabelParams} arg0 - deleteLabel request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function deleteLabel(
  { repo, name }: DeleteLabelParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<DeleteLabelRes, DeleteLabelError>> {
  return await fetch.request<DeleteLabelRes, DeleteLabelError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/labels/${name}`,
    _apiTag: '/{repo}/-/labels/{name}',
    method: 'delete'
  });
}
