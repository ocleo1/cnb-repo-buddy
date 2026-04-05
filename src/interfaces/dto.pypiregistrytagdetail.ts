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
 * @Source dto.PyPIRegistryTagDetail
 */

import { DtoDependency } from './dto.dependency';
import { DtoFile } from './dto.file';
import { DtoLastPusher } from './dto.lastpusher';
import { DtoPyPIMetaData } from './dto.pypimetadata';
export interface DtoPyPIRegistryTagDetail {
  address?: string;
  dependencies?: DtoDependency[];
  desc?: string;
  files?: DtoFile[];
  /**
   * HasProvenance 是否有出生证明; pypi和conan制品由于有多架构，取决于最新推送.
   */
  has_provenance?: boolean;
  last_pusher?: DtoLastPusher;
  metadata?: DtoPyPIMetaData;
  package?: string;
  pull_count?: number;
  recent_pull_count?: number;
  size?: number;
  slug?: string;
  status?: string;
  tag?: string;
}
