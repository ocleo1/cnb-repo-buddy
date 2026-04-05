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
 * @Source dto.CommonRegistryPackageDetail
 */

import { DtoLastPusher } from './dto.lastpusher';
import { DtoCommonRegistryTag } from './dto.commonregistrytag';
export interface DtoCommonRegistryPackageDetail {
  address?: string;
  desc?: string;
  last_pusher?: DtoLastPusher;
  package?: string;
  pull_count?: number;
  recent_pull_count?: number;
  slug?: string;
  tag_total?: number;
  tags?: DtoCommonRegistryTag[];
}
