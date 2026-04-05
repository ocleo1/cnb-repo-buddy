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
 * @Source /{repo}/-/knowledge/embedding/models
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { DtoEmbeddingModel } from '../../interfaces/dto.embeddingmodel';

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description GetModelsRes Success Response Type
 */
export type GetModelsRes = DtoEmbeddingModel[];

/**
 * @description GetModelsError Error Response Type
 */
export type GetModelsError = unknown;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-code:r
* @tags KnowledgeBase
* @name getModels
* @summary 获取当前支持的 Embedding 模型列表
* @request get:/{repo}/-/knowledge/embedding/models

----------------------------------
* @param {string} arg0
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function getModels(
  repo: string,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<GetModelsRes, GetModelsError>> {
  return await fetch.request<GetModelsRes, GetModelsError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/knowledge/embedding/models`,
    _apiTag: '/{repo}/-/knowledge/embedding/models',
    method: 'get'
  });
}
