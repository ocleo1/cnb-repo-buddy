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
 * @Source dto.DockerModelTag
 */

import { DtoDockerModelConfig } from './dto.dockermodelconfig';
import { DtoDockerModelDescriptor } from './dto.dockermodeldescriptor';
import { DtoLastPusher } from './dto.lastpusher';
export interface DtoDockerModelTag {
  address?: string;
  config?: DtoDockerModelConfig;
  descriptor?: DtoDockerModelDescriptor;
  git_address?: string;
  has_provenance?: boolean;
  last_pusher?: DtoLastPusher;
  name?: string;
  pull_count?: number;
  recent_pull_count?: number;
  size?: number;
}
