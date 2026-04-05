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
 * @Source dto.DockerModelTagDetail
 */

import { DtoDockerModelConfig } from './dto.dockermodelconfig';
import { DtoDockerModelDescriptor } from './dto.dockermodeldescriptor';
import { DtoLastPusher } from './dto.lastpusher';
export interface DtoDockerModelTagDetail {
  address?: string;
  config?: DtoDockerModelConfig;
  descriptor?: DtoDockerModelDescriptor;
  /**
   * 源仓库地址
   */
  git_address?: string;
  /**
   * HasProvenance 是否有出生证明; pypi和conan制品由于有多架构，取决于最新推送.
   */
  has_provenance?: boolean;
  last_pusher?: DtoLastPusher;
  package?: string;
  pull_count?: number;
  recent_pull_count?: number;
  size?: number;
  slug?: string;
  tag?: string;
}
