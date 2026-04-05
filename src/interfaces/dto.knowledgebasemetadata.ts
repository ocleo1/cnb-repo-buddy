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
 * @Source dto.KnowledgeBaseMetadata
 */

import { DtoIssueConfig } from './dto.issueconfig';
import { DtoProcessingConfig } from './dto.processingconfig';
export interface DtoKnowledgeBaseMetadata {
  issue?: DtoIssueConfig;
  processing?: DtoProcessingConfig;
  version?: string;
}
