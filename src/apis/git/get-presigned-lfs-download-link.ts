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
 * @Source /{slug}/-/lfs/{oid}
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { DieWebError } from '../../interfaces/die.weberror';

/**
 * @description getPresignedLFSDownloadLink request params
 */
export interface GetPresignedLFSDownloadLinkParams {
  /**
   * @description 仓库标识符。格式：`组织名称/仓库名称`
   */
  slug: string;

  /**
   * @description LFS文件的唯一标识符。
   */
  oid: string;

  /**
   * @description LFS文件名称。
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
 * @description GetPresignedLFSDownloadLinkRes Success Response Type
 */
export type GetPresignedLFSDownloadLinkRes = unknown;

/**
 * @description GetPresignedLFSDownloadLinkError Error Response Type
 */
export type GetPresignedLFSDownloadLinkError = DieWebError;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-code:r
* @tags Git
* @name getPresignedLFSDownloadLink
* @summary 获取 git lfs 文件下载链接
* @request get:/{slug}/-/lfs/{oid}

----------------------------------
* @param {GetPresignedLFSDownloadLinkParams} arg0 - getPresignedLFSDownloadLink request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function getPresignedLFSDownloadLink(
  { slug, oid, ...query }: GetPresignedLFSDownloadLinkParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<GetPresignedLFSDownloadLinkRes, GetPresignedLFSDownloadLinkError>> {
  return await fetch.request<GetPresignedLFSDownloadLinkRes, GetPresignedLFSDownloadLinkError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${slug}/-/lfs/${oid}`,
    _apiTag: '/{slug}/-/lfs/{oid}',
    method: 'get',
    params: query
  });
}
