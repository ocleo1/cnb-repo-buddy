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
 * @Source api.Commit
 */

import { ApiUserInfo } from './api.userinfo';
import { ApiCommitObject } from './api.commitobject';
import { ApiCommitParent } from './api.commitparent';
export interface ApiCommit {
  /**
   * 提交的作者信息。
   */
  author?: ApiUserInfo;
  /**
   * 提交的详细信息。
   */
  commit?: ApiCommitObject;
  /**
   * 提交的提交者信息。
   */
  committer?: ApiUserInfo;
  /**
   * 父提交列表。
   */
  parents?: ApiCommitParent[];
  /**
   * 提交的哈希值。
   */
  sha?: string;
}
