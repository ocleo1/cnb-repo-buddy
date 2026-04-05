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
 * @Source dto.ActivityDate
 */

import { DtoActivityRepoDetail } from './dto.activityrepodetail';
import { DtoActivityJoinGroupDetail } from './dto.activityjoingroupdetail';
import { DtoActivityCreateRepoDetail } from './dto.activitycreaterepodetail';
export interface DtoActivityDate {
  code_review_count?: number;
  code_reviews?: DtoActivityRepoDetail[];
  commit_count?: number;
  commits?: DtoActivityRepoDetail[];
  group_count?: number;
  groups?: DtoActivityJoinGroupDetail[];
  issues?: DtoActivityRepoDetail[];
  issues_count?: number;
  private_score?: number;
  pull_request_count?: number;
  pull_requests?: DtoActivityRepoDetail[];
  repo_count?: number;
  repos?: DtoActivityCreateRepoDetail[];
}
