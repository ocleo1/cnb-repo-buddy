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
 * @Source /{repo}/-/build/ai/auto-pr
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { DtoAiAutoPrReq } from '../../interfaces/dto.aiautoprreq';
import { DtoAiAutoPrResult } from '../../interfaces/dto.aiautoprresult';

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description AiAutoPrRes Success Response Type
 */
export type AiAutoPrRes = DtoAiAutoPrResult;

/**
 * @description AiAutoPrError Error Response Type
 */
export type AiAutoPrError = unknown;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-code:rw
* @tags AI
* @name aiAutoPr
* @summary 根据传入的需求内容和需求标题借助 AI 自动编码并提 PR。Automatically code and create a PR with AI based on the input requirement content and title.
* @request post:/{repo}/-/build/ai/auto-pr

----------------------------------
* @param {string} arg0
* @param {DtoAiAutoPrReq} arg1
* @param {RequestConfig} arg2 - Other reuqest params
*/
export async function aiAutoPr(
  repo: string,
  request: DtoAiAutoPrReq,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<AiAutoPrRes, AiAutoPrError>> {
  return await fetch.request<AiAutoPrRes, AiAutoPrError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/build/ai/auto-pr`,
    _apiTag: '/{repo}/-/build/ai/auto-pr',
    method: 'post',
    data: request
  });
}
