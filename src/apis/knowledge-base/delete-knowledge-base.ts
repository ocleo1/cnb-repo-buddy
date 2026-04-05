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
 * @Source /{repo}/-/knowledge/base
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description DeleteKnowledgeBaseRes Success Response Type
 */
export type DeleteKnowledgeBaseRes = unknown;

/**
 * @description DeleteKnowledgeBaseError Error Response Type
 */
export type DeleteKnowledgeBaseError = unknown;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-code:rw
* @tags KnowledgeBase
* @name deleteKnowledgeBase
* @summary 删除知识库
* @request delete:/{repo}/-/knowledge/base

----------------------------------
* @param {string} arg0
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function deleteKnowledgeBase(
  repo: string,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<DeleteKnowledgeBaseRes, DeleteKnowledgeBaseError>> {
  return await fetch.request<DeleteKnowledgeBaseRes, DeleteKnowledgeBaseError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/knowledge/base`,
    _apiTag: '/{repo}/-/knowledge/base',
    method: 'delete'
  });
}
