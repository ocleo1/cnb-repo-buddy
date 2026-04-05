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
 * @Source /{repo}/-/badge/upload
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { DtoUploadBadgeReq } from '../../interfaces/dto.uploadbadgereq';
import { DtoUploadBadgeResult } from '../../interfaces/dto.uploadbadgeresult';

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description UploadBadgeRes Success Response Type
 */
export type UploadBadgeRes = DtoUploadBadgeResult;

/**
 * @description UploadBadgeError Error Response Type
 */
export type UploadBadgeError = unknown;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-commit-status:rw
* @tags Badge
* @name uploadBadge
* @summary 上传徽章数据。Upload badge data
* @request post:/{repo}/-/badge/upload

----------------------------------
* @param {string} arg0
* @param {DtoUploadBadgeReq} arg1
* @param {RequestConfig} arg2 - Other reuqest params
*/
export async function uploadBadge(
  repo: string,
  request: DtoUploadBadgeReq,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<UploadBadgeRes, UploadBadgeError>> {
  return await fetch.request<UploadBadgeRes, UploadBadgeError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/badge/upload`,
    _apiTag: '/{repo}/-/badge/upload',
    method: 'post',
    data: request
  });
}
