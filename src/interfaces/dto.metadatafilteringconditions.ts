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
 * @Source dto.MetadataFilteringConditions
 */

import { DtoMetadataCondition } from './dto.metadatacondition';
export interface DtoMetadataFilteringConditions {
  conditions?: DtoMetadataCondition[];
  /**
   * "and" 或 "or"，默认 "and"
   */
  logical_operator?: string;
}
