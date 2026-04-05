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
 * @Source /{repo}/-/upload/files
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
 * @description UploadFilesRes Success Response Type
 */
export type UploadFilesRes = DtoUploadAssetsResponse;

/**
 * @description UploadFilesError Error Response Type
 */
export type UploadFilesError = unknown;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-contents:rw
* @tags Pulls,Issues
* @name uploadFiles
* @summary 发起一个上传 files 的请求，返回上传文件的url，请使用 put 发起流式上传。Initiate a request to upload files,returns upload URL.Use PUT to initiate a stream upload.
* @request post:/{repo}/-/upload/files

----------------------------------
* @param {string} arg0
* @param {DtoUploadRequestParams} arg1
* @param {RequestConfig} arg2 - Other reuqest params
*/
export async function uploadFiles(
  repo: string,
  request: DtoUploadRequestParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<UploadFilesRes, UploadFilesError>> {
  return await fetch.request<UploadFilesRes, UploadFilesError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/upload/files`,
    _apiTag: '/{repo}/-/upload/files',
    method: 'post',
    data: request
  });
}
