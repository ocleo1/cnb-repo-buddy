// @ts-nocheck
/* tslint:disable */

/*
 * -------------------------------------------------------------------------
 * ## THIS FILE WAS GENERATED VIA CNB-API-GENERATE                        ##
 * ##                                                                     ##
 * ## AUTHOR: bapelin                                                     ##
 * ## SOURCE: https://cnb.woa.com/cnb/frontend-science/cnb-api-generate   ##
 * -------------------------------------------------------------------------
 * @Version 1.0.2
 * @Source dto.LogInfo
 */

export interface DtoLogInfo {
  /**
   * 构建日志 url
   */
  buildLogUrl?: string;
  /**
   * 提交日志 title
   */
  commitTitle?: string;
  /**
   * 构建开始时间
   */
  createTime?: string;
  /**
   * 构建耗时，单位：ms
   */
  duration?: number;
  /**
   * 事件名
   */
  event?: string;
  /**
   * 事件 url
   */
  eventUrl?: string;
  /**
   * 构建用户是否被冻结
   */
  freeze?: boolean;
  /**
   * 组织名
   */
  groupName?: string;
  /**
   * 流水线标签
   */
  labels?: string;
  /**
   * 构建用户昵称
   */
  nickName?: string;
  /**
   * 失败的子流水线个数
   */
  pipelineFailCount?: number;
  /**
   * 成功的子流水线个数
   */
  pipelineSuccessCount?: number;
  /**
   * 子流水线个数
   */
  pipelineTotalCount?: number;
  /**
   * commitid
   */
  sha?: string;
  /**
   * 仓库路径
   */
  slug?: string;
  /**
   * 构建号
   */
  sn?: string;
  /**
   * 源分支名
   */
  sourceRef?: string;
  /**
   * 源仓库路径
   */
  sourceSlug?: string;
  /**
   * 构建状态
   */
  status?: string;
  /**
   * 目标分支名
   */
  targetRef?: string;
  /**
   * 构建 title
   */
  title?: string;
  /**
   * 用户名
   */
  userName?: string;
}
