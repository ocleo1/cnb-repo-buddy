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
 * @Source /{repo}/-/issues/{number}/property
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { OpenapiIssuePropertiesForm } from '../../interfaces/openapi.issuepropertiesform';
import { ApiIssuePropertyUpdateResult } from '../../interfaces/api.issuepropertyupdateresult';
import { DieWebError } from '../../interfaces/die.weberror';

/**
 * @description updateIssueProperties request params
 */
export interface UpdateIssuePropertiesParams {
  /**
   * @description 不带.git后缀的仓库名称。格式：`组织名称/仓库名称`
   */
  repo: string;

  /**
   * @description Issue唯一标识编号。
   */
  number: number;
}

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description UpdateIssuePropertiesRes Success Response Type
 */
export type UpdateIssuePropertiesRes = ApiIssuePropertyUpdateResult;

/**
 * @description UpdateIssuePropertiesError Error Response Type
 */
export type UpdateIssuePropertiesError = DieWebError;

/**
* @description 为指定Issue批量更新多个自定义属性的值，要求属性 key 必须已存在，允许部分失败
* 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-issue:rw
* @tags Issues
* @name updateIssueProperties
* @summary 批量更新Issue自定义属性值
* @request patch:/{repo}/-/issues/{number}/property

----------------------------------
* @param {UpdateIssuePropertiesParams} arg0 - updateIssueProperties request params
* @param {OpenapiIssuePropertiesForm} arg1
* @param {RequestConfig} arg2 - Other reuqest params
*/
export async function updateIssueProperties(
  { repo, number }: UpdateIssuePropertiesParams,
  issue_properties_form: OpenapiIssuePropertiesForm,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<UpdateIssuePropertiesRes, UpdateIssuePropertiesError>> {
  return await fetch.request<UpdateIssuePropertiesRes, UpdateIssuePropertiesError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/issues/${number}/property`,
    _apiTag: '/{repo}/-/issues/{number}/property',
    method: 'patch',
    data: issue_properties_form
  });
}
