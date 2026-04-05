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
 * @Source dto.KnowledgeBaseInfoRes
 */

import { DtoEmbeddingModels } from './dto.embeddingmodels';
import { DtoKnowledgeBaseMetadata } from './dto.knowledgebasemetadata';
import { DtoDocumentStatistics } from './dto.documentstatistics';
export interface DtoKnowledgeBaseInfoRes {
  embedding_model?: DtoEmbeddingModels;
  exclude?: string;
  id?: string;
  include?: string;
  issue_last_sync_time?: string;
  issue_sync_enabled?: boolean;
  last_commit_sha?: string;
  metadata?: DtoKnowledgeBaseMetadata;
  statistics?: DtoDocumentStatistics;
}
