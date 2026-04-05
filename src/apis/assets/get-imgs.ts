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
 * @Source /{repo}/-/imgs/{imgPath}
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';

/**
 * @description getImgs request params
 */
export interface GetImgsParams {
  /**
   * @description 仓库路径
   */
  repo: string;

  /**
   * @description 图片路径，如果完整图片路径是 https://cnb.cool/cnb/feedback/-/imgs/to/img.png，则 imgPath 是 to/img.png
   */
  imgPath: string;
}

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description GetImgsRes Success Response Type
 */
export type GetImgsRes = unknown;

/**
 * @description GetImgsError Error Response Type
 */
export type GetImgsError = unknown;

/**
* @description 注意：后续版本该接口可能将被移出 Assets 分类
* 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-contents:r
* @tags Assets,Pulls,Issues
* @name getImgs
* @summary 获取 issue 图片或合并请求图片的请求，返回图片二进制内容。Request to retrieve image of issues and pull requests, returns binary content.
* @request get:/{repo}/-/imgs/{imgPath}

----------------------------------
* @param {GetImgsParams} arg0 - getImgs request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function getImgs(
  { repo, imgPath }: GetImgsParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<GetImgsRes, GetImgsError>> {
  return await fetch.request<GetImgsRes, GetImgsError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/imgs/${imgPath}`,
    _apiTag: '/{repo}/-/imgs/{imgPath}',
    method: 'get'
  });
}
