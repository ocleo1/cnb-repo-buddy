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
 * @Source /{repo}/-/labels/{name}
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { ApiPatchLabelForm } from '../../interfaces/api.patchlabelform';
import { ApiLabel } from '../../interfaces/api.label';
import { DieWebError } from '../../interfaces/die.weberror';

/**
 * @description patchLabel request params
 */
export interface PatchLabelParams {
  /**
   * @description repo
   */
  repo: string;

  /**
   * @description label name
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
 * @description PatchLabelRes Success Response Type
 */
export type PatchLabelRes = ApiLabel;

/**
 * @description PatchLabelError Error Response Type
 */
export type PatchLabelError = DieWebError;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-notes:rw
* @tags RepoLabels
* @name patchLabel
* @summary 更新标签信息。Update label information.
* @request patch:/{repo}/-/labels/{name}

----------------------------------
* @param {PatchLabelParams} arg0 - patchLabel request params
* @param {ApiPatchLabelForm} arg1
* @param {RequestConfig} arg2 - Other reuqest params
*/
export async function patchLabel(
  { repo, name }: PatchLabelParams,
  patch_label_form: ApiPatchLabelForm,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<PatchLabelRes, PatchLabelError>> {
  return await fetch.request<PatchLabelRes, PatchLabelError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/labels/${name}`,
    _apiTag: '/{repo}/-/labels/{name}',
    method: 'patch',
    data: patch_label_form
  });
}
