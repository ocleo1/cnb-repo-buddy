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
 * @Source /{slug}/-/code/issues/{record_id}
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { ApiCodeIssueDetail } from '../../interfaces/api.codeissuedetail';
import { DieWebError } from '../../interfaces/die.weberror';

/**
 * @description getCodeIssueDetailOpenAPI request params
 */
export interface GetCodeIssueDetailOpenAPIParams {
  /**
   * @description repo
   */
  slug: string;

  /**
   * @description 源码扫描问题记录ID
   */
  record_id: number;
}

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description GetCodeIssueDetailOpenAPIRes Success Response Type
 */
export type GetCodeIssueDetailOpenAPIRes = ApiCodeIssueDetail;

/**
 * @description GetCodeIssueDetailOpenAPIError Error Response Type
 */
export type GetCodeIssueDetailOpenAPIError = DieWebError;

/**
* @description 根据问题记录ID获取源码扫描问题的详细信息，包括问题位置、责任人、规则描述等
* 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-code:r
* @tags RepoCodeIssue
* @name getCodeIssueDetailOpenAPI
* @summary 获取源码扫描问题详情
* @request get:/{slug}/-/code/issues/{record_id}

----------------------------------
* @param {GetCodeIssueDetailOpenAPIParams} arg0 - getCodeIssueDetailOpenAPI request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function getCodeIssueDetailOpenAPI(
  { slug, record_id }: GetCodeIssueDetailOpenAPIParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<GetCodeIssueDetailOpenAPIRes, GetCodeIssueDetailOpenAPIError>> {
  return await fetch.request<GetCodeIssueDetailOpenAPIRes, GetCodeIssueDetailOpenAPIError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${slug}/-/code/issues/${record_id}`,
    _apiTag: '/{slug}/-/code/issues/{record_id}',
    method: 'get'
  });
}
