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
 * @Source dto.ContainerTag
 */

import { DtoContainerAnnotation } from './dto.containerannotation';
import { DtoContainerImage } from './dto.containerimage';
import { DtoLastPusher } from './dto.lastpusher';
export interface DtoContainerTag {
  address?: string;
  annotations?: DtoContainerAnnotation;
  git_address?: string;
  has_provenance?: boolean;
  images?: DtoContainerImage[];
  last_pusher?: DtoLastPusher;
  name?: string;
  pull_count?: number;
  recent_pull_count?: number;
  type?: string;
}
