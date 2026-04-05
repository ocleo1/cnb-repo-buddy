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
 * @Source api.PullReviewCreationForm
 */

import { ApiPullReviewCommentCreationForm } from './api.pullreviewcommentcreationform';
export interface ApiPullReviewCreationForm {
  /**
   * Review的评审意见内容。
   */
  body?: string;
  /**
   * 评审中的具体评论列表。
   */
  comments?: ApiPullReviewCommentCreationForm[];
  /**
   * Review事件类型.如：`approve`,`comment`,`request_changes`,`pending`
   */
  event?: string;
}
