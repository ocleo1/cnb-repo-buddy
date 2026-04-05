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
 * @Source web.CommitAnnotationInBatch
 */

import { WebCommitAnnotation } from './web.commitannotation';
export interface WebCommitAnnotationInBatch {
  /**
   * 提交元数据列表。
   */
  annotations?: WebCommitAnnotation[];
  /**
   * 提交哈希值。
   */
  commit_hash?: string;
}
