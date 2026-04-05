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
 * @Source web.ContributorTrend
 */

import { WebAuthor } from './web.author';
import { WebWeek } from './web.week';
export interface WebContributorTrend {
  /**
   * 贡献者信息
   */
  author?: WebAuthor;
  /**
   * 贡献者的总提交数
   */
  commit_count?: number;
  /**
   * 贡献者以周为单位的提交趋势数据
   */
  weeks?: WebWeek[];
}
