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
 * @Source /{repo}/-/ai/chat/completions
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { DtoAiChatCompletionsReq } from '../../interfaces/dto.aichatcompletionsreq';
import { DtoAiChatCompletionsResult } from '../../interfaces/dto.aichatcompletionsresult';

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description AiChatCompletionsRes Success Response Type
 */
export type AiChatCompletionsRes = DtoAiChatCompletionsResult;

/**
 * @description AiChatCompletionsError Error Response Type
 */
export type AiChatCompletionsError = unknown;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-code:r
* @tags AI
* @name aiChatCompletions
* @summary AI 对话。调用者需有代码写权限（CNB_TOKEN 仅需读权限，部署令牌不检查读写权限）。AI chat completions. Requires caller to have repo write permission.
* @request post:/{repo}/-/ai/chat/completions

----------------------------------
* @param {string} arg0
* @param {DtoAiChatCompletionsReq} arg1
* @param {RequestConfig} arg2 - Other reuqest params
*/
export async function aiChatCompletions(
  repo: string,
  request: DtoAiChatCompletionsReq,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<AiChatCompletionsRes, AiChatCompletionsError>> {
  return await fetch.request<AiChatCompletionsRes, AiChatCompletionsError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/ai/chat/completions`,
    _apiTag: '/{repo}/-/ai/chat/completions',
    method: 'post',
    data: request
  });
}
