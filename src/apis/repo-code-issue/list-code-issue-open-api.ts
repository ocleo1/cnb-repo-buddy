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
 * @Source /{slug}/-/code/issues
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { ApiCodeIssueListData } from '../../interfaces/api.codeissuelistdata';
import { DieWebError } from '../../interfaces/die.weberror';

/**
 * @description listCodeIssueOpenAPI request params
 */
export interface ListCodeIssueOpenAPIParams {
  /**
   * @description repo
   */
  slug: string;

  /**
   * @description 问题规则，用于筛选特定类型的问题
   */
  issue_rule?: string;

  /**
   * @description 严重程度，用于筛选特定风险等级的问题
   */
  risk_level?: string;

  /**
   * @description 分页页码
   * @default 1
   */
  page?: number;

  /**
   * @description 每页条数
   * @default 10
   */
  page_size?: number;
}

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description ListCodeIssueOpenAPIRes Success Response Type
 */
export type ListCodeIssueOpenAPIRes = ApiCodeIssueListData;

/**
 * @description ListCodeIssueOpenAPIError Error Response Type
 */
export type ListCodeIssueOpenAPIError = DieWebError;

/**
* @description 获取指定仓库的源码扫描问题列表，支持按问题规则和严重程度筛选
* 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-code:r
* @tags RepoCodeIssue
* @name listCodeIssueOpenAPI
* @summary 获取源码扫描问题列表
* @request get:/{slug}/-/code/issues

----------------------------------
* @param {ListCodeIssueOpenAPIParams} arg0 - listCodeIssueOpenAPI request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function listCodeIssueOpenAPI(
  { slug, ...query }: ListCodeIssueOpenAPIParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<ListCodeIssueOpenAPIRes, ListCodeIssueOpenAPIError>> {
  return await fetch.request<ListCodeIssueOpenAPIRes, ListCodeIssueOpenAPIError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${slug}/-/code/issues`,
    _apiTag: '/{slug}/-/code/issues',
    method: 'get',
    params: query
  });
}
