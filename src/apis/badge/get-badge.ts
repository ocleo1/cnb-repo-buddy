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
 * @Source /{repo}/-/badge/git/{sha}/{badge}
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { DtoGetBadgeReq } from '../../interfaces/dto.getbadgereq';
import { DtoGetBadgeResult } from '../../interfaces/dto.getbadgeresult';

/**
 * @description getBadge request params
 */
export interface GetBadgeParams {
  /**
   * @description 仓库完整路径
   */
  repo: string;

  /**
   * @description latest 或 commit 8 位短 hash（例如 89d48c07）
   */
  sha: string;

  /**
   * @description 徽章名，例如 pr 事件徽章名为：ci/status/pull_request, 如需获取 JSON 数据，可加上 .json 后缀，如：ci/status/pull_request.json
   */
  badge: string;
}

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description GetBadgeRes Success Response Type
 */
export type GetBadgeRes = DtoGetBadgeResult;

/**
 * @description GetBadgeError Error Response Type
 */
export type GetBadgeError = unknown;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-commit-status:r
* @tags Badge
* @name getBadge
* @summary 获取徽章 svg 或 JSON 数据。Get badge svg or JSON data.
* @request get:/{repo}/-/badge/git/{sha}/{badge}

----------------------------------
* @param {GetBadgeParams} arg0 - getBadge request params
* @param {DtoGetBadgeReq} arg1
* @param {RequestConfig} arg2 - Other reuqest params
*/
export async function getBadge(
  { repo, sha, badge }: GetBadgeParams,
  request: DtoGetBadgeReq,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<GetBadgeRes, GetBadgeError>> {
  return await fetch.request<GetBadgeRes, GetBadgeError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/badge/git/${sha}/${badge}`,
    _apiTag: '/{repo}/-/badge/git/{sha}/{badge}',
    method: 'get',
    data: request
  });
}
