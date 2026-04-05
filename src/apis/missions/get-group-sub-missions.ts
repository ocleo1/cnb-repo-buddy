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
 * @Source /{slug}/-/missions
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';
import { DtoMissions4User } from '../../interfaces/dto.missions4user';

/**
 * @description getGroupSubMissions request params
 */
export interface GetGroupSubMissionsParams {
  /**
   * @description 组织 slug
   */
  slug: string;

  /**
   * @description 页码
   * @default 1
   */
  page?: number;

  /**
   * @description 每页数量
   * @default 10
   */
  page_size?: number;

  /**
   * @description 任务集类型
   */
  filter_type?: 'private' | 'public';

  /**
   * @description 排序类型，默认created_at
   */
  order_by?: 'created_at' | 'name';

  /**
   * @description 排序顺序
   * @default false
   */
  desc?: boolean;

  /**
   * @description 查全部/查询直接属于当前组织的仓库/查询子组织的仓库
   */
  descendant?: 'all' | 'sub' | 'grand';

  /**
   * @description 搜索关键字
   */
  search?: string;
}

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description GetGroupSubMissionsRes Success Response Type
 */
export type GetGroupSubMissionsRes = DtoMissions4User[];

/**
 * @description GetGroupSubMissionsError Error Response Type
 */
export type GetGroupSubMissionsError = unknown;

/**
* @description 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* group-resource:r
* @tags Missions
* @name getGroupSubMissions
* @summary 查询组织下面用户有权限查看到的任务集。Query all missions that the user has permission to see under the specific organization.
* @request get:/{slug}/-/missions

----------------------------------
* @param {GetGroupSubMissionsParams} arg0 - getGroupSubMissions request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function getGroupSubMissions(
  { slug, ...query }: GetGroupSubMissionsParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<GetGroupSubMissionsRes, GetGroupSubMissionsError>> {
  return await fetch.request<GetGroupSubMissionsRes, GetGroupSubMissionsError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${slug}/-/missions`,
    _apiTag: '/{slug}/-/missions',
    method: 'get',
    params: query
  });
}
