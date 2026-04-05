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
 * @Source web.RepoContribTrend
 */

import { WebMeta } from './web.meta';
import { WebWeek } from './web.week';
import { WebContributorTrend } from './web.contributortrend';
export interface WebRepoContribTrend {
  meta?: WebMeta;
  repo_data?: WebWeek[];
  user_total?: number;
  users_data?: WebContributorTrend[];
  week_total?: number;
  /**
   * 是否统计增删的行数, 默认总提交超过 10000 的仓库不统计
   */
  with_line_counts?: boolean;
}
