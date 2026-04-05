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
 * @Source dto.Package
 */

import { DtoLastPusher } from './dto.lastpusher';
import { DtoPackageType } from '../enums/dto.packagetype';
export interface DtoPackage {
  count?: number;
  description?: string;
  is_dir?: boolean;
  labels?: string[];
  last_artifact_name?: string;
  last_pusher?: DtoLastPusher;
  name?: string;
  package?: string;
  package_type?: DtoPackageType;
  pull_count?: number;
  recent_pull_count?: number;
}
