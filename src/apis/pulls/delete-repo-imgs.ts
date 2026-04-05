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
 * @Source /{repo}/-/imgs/{imgPath}
 */

import type { IncomingMessage } from 'http';
import fetch from '@/request';
import { CnbRequestOptions, CnbRequestResult } from '@cnb/request';
import { AxiosRequestConfig } from 'axios';

/**
 * @description deleteRepoImgs request params
 */
export interface DeleteRepoImgsParams {
  /**
   * @description 不带.git后缀的仓库名称。格式：`组织名称/仓库名称`
   */
  repo: string;

  /**
   * @description 图片访问链接的imgs后半部分，比如链接是 https://cnb.cool/cnb/feedback/-/imgs/abc/1234abcd.png，imgPath 就是 abc/1234abcd.png。
   */
  imgPath: string;
}

/**
 * @description Other reuqest params
 */
type RequestConfig<DataType = any> = AxiosRequestConfig<DataType> & {
  options?: CnbRequestOptions;
  req?: IncomingMessage;
};

/**
 * @description DeleteRepoImgsRes Success Response Type
 */
export type DeleteRepoImgsRes = unknown;

/**
 * @description DeleteRepoImgsError Error Response Type
 */
export type DeleteRepoImgsError = unknown;

/**
* @description 删除 UploadImgs 上传的图片
* 访问令牌调用此接口需包含以下权限。Required permissions for access token. 
* repo-manage:rw
* @tags Pulls,Issues
* @name deleteRepoImgs
* @summary 删除 UploadImgs 上传的图片
* @request delete:/{repo}/-/imgs/{imgPath}

----------------------------------
* @param {DeleteRepoImgsParams} arg0 - deleteRepoImgs request params
* @param {RequestConfig} arg1 - Other reuqest params
*/
export async function deleteRepoImgs(
  { repo, imgPath }: DeleteRepoImgsParams,
  { req, options, ...axiosConfig }: RequestConfig = {}
): Promise<CnbRequestResult<DeleteRepoImgsRes, DeleteRepoImgsError>> {
  return await fetch.request<DeleteRepoImgsRes, DeleteRepoImgsError>({
    ...axiosConfig,
    _next_req: req,
    options: options,
    url: `/${repo}/-/imgs/${imgPath}`,
    _apiTag: '/{repo}/-/imgs/{imgPath}',
    method: 'delete'
  });
}
