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
 * @Source dto.PipelineStatus
 */

import { DtoPipelineLabel } from './dto.pipelinelabel';
import { DtoStage } from './dto.stage';
export interface DtoPipelineStatus {
  /**
   * 流水线耗时
   */
  duration?: number;
  /**
   * 流水线 id
   */
  id?: string;
  /**
   * 流水线标签
   */
  labels?: DtoPipelineLabel[];
  /**
   * 流水线计费核时
   */
  metricCoreHours?: number;
  /**
   * 流水线计费耗时，单位：ms
   */
  metricDuration?: number;
  /**
   * 流水线各 stage 的状态
   */
  stages?: DtoStage[];
  /**
   * 流水线状态
   */
  status?: string;
}
