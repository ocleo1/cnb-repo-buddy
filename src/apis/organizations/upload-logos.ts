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
 * @Source /{group}/-/upload/logos
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { DtoUploadRequestParams } from '../../interfaces/dto.uploadrequestparams';
import { DtoUploadAssetsResponse } from '../../interfaces/dto.uploadassetsresponse';

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description UploadLogosRes Success Response Type
 */
export type UploadLogosRes = DtoUploadAssetsResponse;

/**
 * @description UploadLogosError Error Response Type
 */
export type UploadLogosError = unknown;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* group-manage:rw
* @tags Organizations
* @name uploadLogos
* @summary 发起一个上传 logo 的请求，返回上传文件的url，请使用 put 发起流式上传。Initiate a request to upload logo,returns upload URL.Use PUT to initiate a stream upload.
* @request post:/{group}/-/upload/logos

----------------------------------
* @param {string} arg0
* @param {DtoUploadRequestParams} arg1
* @param {RequestConfig} arg2 - Other reuqest params
*/
export async function uploadLogos(
  group: string,
  request: DtoUploadRequestParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<UploadLogosRes, UploadLogosError>> {
  return await fetch.request<UploadLogosRes, UploadLogosError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${group}/-/upload/logos`,
    _apiTag: '/{group}/-/upload/logos',
    method: 'post',
    data: request
  });
}
