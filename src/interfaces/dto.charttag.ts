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
 * @Source dto.ChartTag
 */

import { DtoLastPusher } from './dto.lastpusher';
import { ChartMetadata } from './chart.metadata';
export interface DtoChartTag {
  address?: string;
  digest?: string;
  git_address?: string;
  has_provenance?: boolean;
  is_deprecated?: boolean;
  last_pusher?: DtoLastPusher;
  metadata?: ChartMetadata;
  name?: string;
  pull_count?: number;
  recent_pull_count?: number;
  size?: number;
}
