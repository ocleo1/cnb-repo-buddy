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
 * @Source /events/{repo}/-/{date}
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';

/**
 * @description getEvents request params
 */
export interface GetEventsParams {
  /**
   * @description repo path
   */
  repo: string;

  /**
   * @description 动态日期,支持按天或小时为维度获取,格式为yy-mm-dd-h or yy-mm-dd, eg:2025-09-11-5
   */
  date: string;
}

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description GetEventsRes Success Response Type
 */
export type GetEventsRes = unknown;

/**
 * @description GetEventsError Error Response Type
 */
export type GetEventsError = unknown;

/**
* @description No description
* @tags Event
* @name getEvents
* @summary 获取仓库动态预签名地址，并返回内容。Get events pre-signed URL and return content.
* @request get:/events/{repo}/-/{date}

----------------------------------
* @param {GetEventsParams} arg0 - getEvents request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function getEvents(
  { repo, date }: GetEventsParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<GetEventsRes, GetEventsError>> {
  return await fetch.request<GetEventsRes, GetEventsError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/events/${repo}/-/${date}`,
    _apiTag: '/events/{repo}/-/{date}',
    method: 'get'
  });
}
