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
 * @Source api.CompareResponse
 */

import { ApiCommit } from './api.commit';
import { ApiCommitDiffFilePatch } from './api.commitdifffilepatch';
export interface ApiCompareResponse {
  /**
   * 基准对比提交。
   */
  base_commit?: ApiCommit;
  /**
   * 提交列表。
   */
  commits?: ApiCommit[];
  /**
   * 文件差异列表。
   */
  files?: ApiCommitDiffFilePatch[];
  /**
   * 源分支最新提交。
   */
  head_commit?: ApiCommit;
  /**
   * 共同祖先提交。
   */
  merge_base_commit?: ApiCommit;
  /**
   * 总提交数。
   */
  total_commits?: number;
}
