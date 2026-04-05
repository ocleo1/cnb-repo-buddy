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
 * @Source /{repo}/-/upload/imgs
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
 * @description UploadImgsRes Success Response Type
 */
export type UploadImgsRes = DtoUploadAssetsResponse;

/**
 * @description UploadImgsError Error Response Type
 */
export type UploadImgsError = unknown;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-contents:rw
* @tags Pulls,Issues
* @name uploadImgs
* @summary 发起一个上传 imgs 的请求，返回上传文件的url，请使用 put 发起流式上传。Initiate a request to upload images,returns upload URL.Use PUT to initiate a stream upload.
* @request post:/{repo}/-/upload/imgs

----------------------------------
* @param {string} arg0
* @param {DtoUploadRequestParams} arg1
* @param {RequestConfig} arg2 - Other reuqest params
*/
export async function uploadImgs(
  repo: string,
  request: DtoUploadRequestParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<UploadImgsRes, UploadImgsError>> {
  return await fetch.request<UploadImgsRes, UploadImgsError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/upload/imgs`,
    _apiTag: '/{repo}/-/upload/imgs',
    method: 'post',
    data: request
  });
}
