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
 * @Source /{repo}/-/git/commit-statuses/{commitish}
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { GitWoaComCnbMonorepoGitInternalAppGitServiceBffApiCommitStatus } from '../../interfaces/git_woa_com_cnb_monorepo_git_internal_app_git_service_bff_api.commitstatus';
import { DieWebError } from '../../interfaces/die.weberror';

/**
 * @description getCommitStatuses request params
 */
export interface GetCommitStatusesParams {
  /**
   * @description 不带.git后缀的仓库名称。格式：`组织名称/仓库名称`
   */
  repo: string;

  /**
   * @description Git引用标识符。格式：`分支名称`,`提交哈希值`,`标签名称`
   */
  commitish: string;
}

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description GetCommitStatusesRes Success Response Type
 */
export type GetCommitStatusesRes = GitWoaComCnbMonorepoGitInternalAppGitServiceBffApiCommitStatus[];

/**
 * @description GetCommitStatusesError Error Response Type
 */
export type GetCommitStatusesError = DieWebError;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-code:r
* @tags Git
* @name getCommitStatuses
* @summary 查询指定 commit 的提交状态。List commit check statuses.
* @request get:/{repo}/-/git/commit-statuses/{commitish}

----------------------------------
* @param {GetCommitStatusesParams} arg0 - getCommitStatuses request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function getCommitStatuses(
  { repo, commitish }: GetCommitStatusesParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<GetCommitStatusesRes, GetCommitStatusesError>> {
  return await fetch.request<GetCommitStatusesRes, GetCommitStatusesError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/git/commit-statuses/${commitish}`,
    _apiTag: '/{repo}/-/git/commit-statuses/{commitish}',
    method: 'get'
  });
}
