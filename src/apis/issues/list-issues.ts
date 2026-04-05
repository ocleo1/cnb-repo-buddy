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
 * @Source /{repo}/-/issues
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { ApiIssue } from '../../interfaces/api.issue';
import { DieWebError } from '../../interfaces/die.weberror';

/**
 * @description listIssues request params
 */
export interface ListIssuesParams {
  /**
   * @description 不带.git后缀的仓库名称。格式：`组织名称/仓库名称`
   */
  repo: string;

  /**
   * @description 分页页码，输入值小于1，则调整为1。
   * @default 1
   */
  page?: number;

  /**
   * @description 分页页大小，输入值小于0，则调整为10;输入值大于100，则调整为100。
   * @default 10
   */
  page_size?: number;

  /**
   * @description Issue状态过滤。可选值：`open`、`closed`
   */
  state?: string;

  /**
   * @description Issue搜索关键词，支持在标题和内容中模糊搜索。
   */
  keyword?: string;

  /**
   * @description Issue优先级过滤。示例：`-2P,-1P,P0,P1,P2,P3`
   */
  priority?: string;

  /**
   * @description Issue标签过滤。示例：`git,bug,feature`
   */
  labels?: string;

  /**
   * @description 标签过滤操作符。可选值：`contains_any`,`contains_all`
   * @default contains_any
   */
  labels_operator?: string;

  /**
   * @description Issue创建者过滤，多个作者用英文逗号分隔。示例：`张三,李四`
   */
  authors?: string;

  /**
   * @description Issue处理人过滤，多个处理人用英文逗号分隔，-表示未分配处理人。示例：`张三,李四`,`-`
   */
  assignees?: string;

  /**
   * @description Issue更新时间范围开始。示例：`2022-01-31`
   */
  updated_time_begin?: string;

  /**
   * @description Issue更新时间范围结束。示例：`2022-02-16`
   */
  updated_time_end?: string;

  /**
   * @description Issue关闭时间范围开始。示例：`2022-01-31`
   */
  close_time_begin?: string;

  /**
   * @description Issue关闭时间范围结束。示例：`2022-02-16`
   */
  close_time_end?: string;

  /**
   * @description Issue排序字段，-前缀表示倒序。可选值：`created_at`,`-created_at`,`-updated_at`,`-last_acted_at`
   */
  order_by?: string;
}

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description ListIssuesRes Success Response Type
 */
export type ListIssuesRes = ApiIssue[];

/**
 * @description ListIssuesError Error Response Type
 */
export type ListIssuesError = DieWebError;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-issue:r
* @tags Issues
* @name listIssues
* @summary 查询仓库的 Issues。List issues.
* @request get:/{repo}/-/issues

----------------------------------
* @param {ListIssuesParams} arg0 - listIssues request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function listIssues(
  { repo, ...query }: ListIssuesParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<ListIssuesRes, ListIssuesError>> {
  return await fetch.request<ListIssuesRes, ListIssuesError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/issues`,
    _apiTag: '/{repo}/-/issues',
    method: 'get',
    params: query
  });
}
