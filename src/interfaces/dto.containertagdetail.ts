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
 * @Source dto.ContainerTagDetail
 */

import { DtoContainerAnnotation } from './dto.containerannotation';
import { DtoContainerImage } from './dto.containerimage';
import { DtoLastPusher } from './dto.lastpusher';
export interface DtoContainerTagDetail {
  address?: string;
  annotations?: DtoContainerAnnotation;
  /**
   * 源仓库地址
   */
  git_address?: string;
  /**
   * HasProvenance 是否有出生证明; pypi和conan制品由于有多架构，取决于最新推送.
   */
  has_provenance?: boolean;
  image?: DtoContainerImage;
  last_pusher?: DtoLastPusher;
  /**
   * 返回的结果是否和提供的架构匹配
   */
  matches_requested_arch?: boolean;
  options?: DtoContainerImage[];
  package?: string;
  pull_count?: number;
  recent_pull_count?: number;
  slug?: string;
  tag?: string;
  type?: string;
}
