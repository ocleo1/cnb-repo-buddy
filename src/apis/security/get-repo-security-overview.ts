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
 * @Source /{repo}/-/security/overview
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { DtoRepoSecurityOverview } from '../../interfaces/dto.reposecurityoverview';
import { DieWebError } from '../../interfaces/die.weberror';

/**
 * @description getRepoSecurityOverview request params
 */
export interface GetRepoSecurityOverviewParams {
  /**
   * @description 仓库名称
   */
  repo: string;

  /**
   * @description 类型，多个类型用逗号分隔code_sensitive,code_vulnerability,code_issue，为空默认查询所有类型
   */
  types?: string;

  /**
   * @description 查询类型下开启或忽略的各风险类型概览数量,可选值：open,ignore,all，默认all
   */
  tab?: string;
}

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description GetRepoSecurityOverviewRes Success Response Type
 */
export type GetRepoSecurityOverviewRes = DtoRepoSecurityOverview;

/**
 * @description GetRepoSecurityOverviewError Error Response Type
 */
export type GetRepoSecurityOverviewError = DieWebError;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-security:r
* @tags Security
* @name getRepoSecurityOverview
* @summary 查询仓库安全模块概览数据。Query the security overview data of a repository
* @request get:/{repo}/-/security/overview

----------------------------------
* @param {GetRepoSecurityOverviewParams} arg0 - getRepoSecurityOverview request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function getRepoSecurityOverview(
  { repo, ...query }: GetRepoSecurityOverviewParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<GetRepoSecurityOverviewRes, GetRepoSecurityOverviewError>> {
  return await fetch.request<GetRepoSecurityOverviewRes, GetRepoSecurityOverviewError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/security/overview`,
    _apiTag: '/{repo}/-/security/overview',
    method: 'get',
    params: query
  });
}
