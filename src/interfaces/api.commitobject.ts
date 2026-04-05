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
 * @Source api.CommitObject
 */

import { ApiSignature } from './api.signature';
import { ApiCommitObjectTree } from './api.commitobjecttree';
import { ApiCommitObjectVerification } from './api.commitobjectverification';
export interface ApiCommitObject {
  /**
   * 提交的作者签名信息。
   */
  author?: ApiSignature;
  /**
   * 提交的评论数量。
   */
  comment_count?: number;
  /**
   * 提交的提交者签名信息。
   */
  committer?: ApiSignature;
  /**
   * 提交的消息内容。
   */
  message?: string;
  /**
   * 提交对应的树对象信息。
   */
  tree?: ApiCommitObjectTree;
  /**
   * 提交的验证信息。
   */
  verification?: ApiCommitObjectVerification;
}
