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
 * @Source /{repo}/-/releases/tags/{tag}
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { ApiRelease } from '../../interfaces/api.release';
import { DieWebError } from '../../interfaces/die.weberror';

/**
 * @description getReleaseByTag request params
 */
export interface GetReleaseByTagParams {
  /**
   * @description 不带.git后缀的仓库名称。格式：`组织名称/仓库名称`
   */
  repo: string;

  /**
   * @description 标签名称。
   */
  tag: string;
}

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description GetReleaseByTagRes Success Response Type
 */
export type GetReleaseByTagRes = ApiRelease;

/**
 * @description GetReleaseByTagError Error Response Type
 */
export type GetReleaseByTagError = DieWebError;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-code:r
* @tags Releases
* @name getReleaseByTag
* @summary 通过 tag 查询指定 release,包含附件信息。Get a release by tag, include assets information.
* @request get:/{repo}/-/releases/tags/{tag}

----------------------------------
* @param {GetReleaseByTagParams} arg0 - getReleaseByTag request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function getReleaseByTag(
  { repo, tag }: GetReleaseByTagParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<GetReleaseByTagRes, GetReleaseByTagError>> {
  return await fetch.request<GetReleaseByTagRes, GetReleaseByTagError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/releases/tags/${tag}`,
    _apiTag: '/{repo}/-/releases/tags/{tag}',
    method: 'get'
  });
}
