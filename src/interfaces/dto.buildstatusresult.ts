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
 * @Source dto.BuildStatusResult
 */

import { DtoPipelineStatus } from './dto.pipelinestatus';
export interface DtoBuildStatusResult {
  /**
   * 流水线的状态
   */
  pipelinesStatus?: Record<string, DtoPipelineStatus>;
  /**
   * 构建状态
   */
  status?: string;
}
