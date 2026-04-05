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
 * @Source dto.Badge
 */

import { DtoBadgeGroup } from './dto.badgegroup';
export interface DtoBadge {
  /**
   * 徽章描述
   */
  desc?: string;
  /**
   * 徽章分组
   */
  group?: DtoBadgeGroup;
  /**
   * 徽章链接
   */
  link?: string;
  /**
   * 徽章名称
   */
  name?: string;
  /**
   * 徽章类型
   */
  type?: string;
  /**
   * 徽章URL
   */
  url?: string;
}
