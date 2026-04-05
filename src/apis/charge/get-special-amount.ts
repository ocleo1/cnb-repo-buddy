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
 * @Source /{slug}/-/charge/special-amount
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { DtoSpecialAmount } from '../../interfaces/dto.specialamount';

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description GetSpecialAmountRes Success Response Type
 */
export type GetSpecialAmountRes = DtoSpecialAmount;

/**
 * @description GetSpecialAmountError Error Response Type
 */
export type GetSpecialAmountError = unknown;

/**
* @description 查看根组织的特权额度，需要根组织的 master 以上权限才可以查看
* 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* group-resource:r
* @tags Charge
* @name getSpecialAmount
* @summary 查看特权额度
* @request get:/{slug}/-/charge/special-amount

----------------------------------
* @param {string} arg0
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function getSpecialAmount(
  slug: string,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<GetSpecialAmountRes, GetSpecialAmountError>> {
  return await fetch.request<GetSpecialAmountRes, GetSpecialAmountError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${slug}/-/charge/special-amount`,
    _apiTag: '/{slug}/-/charge/special-amount',
    method: 'get'
  });
}
