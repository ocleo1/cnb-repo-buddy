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
 * @Source /{repo}/-/build/crontab/sync/{branch}
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { DtoBuildCommonResult } from '../../interfaces/dto.buildcommonresult';

/**
 * @description buildCrontabSync request params
 */
export interface BuildCrontabSyncParams {
  /**
   * @description repo
   */
  repo: string;

  /**
   * @description Branch
   */
  branch: string;
}

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description BuildCrontabSyncRes Success Response Type
 */
export type BuildCrontabSyncRes = DtoBuildCommonResult;

/**
 * @description BuildCrontabSyncError Error Response Type
 */
export type BuildCrontabSyncError = unknown;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-cnb-trigger:rw
* @tags Build
* @name buildCrontabSync
* @summary 同步仓库分支下的定时任务。 Synchronize the content under the repository branch.
* @request post:/{repo}/-/build/crontab/sync/{branch}

----------------------------------
* @param {BuildCrontabSyncParams} arg0 - buildCrontabSync request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function buildCrontabSync(
  { repo, branch }: BuildCrontabSyncParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<BuildCrontabSyncRes, BuildCrontabSyncError>> {
  return await fetch.request<BuildCrontabSyncRes, BuildCrontabSyncError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/build/crontab/sync/${branch}`,
    _apiTag: '/{repo}/-/build/crontab/sync/{branch}',
    method: 'post'
  });
}
