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
 * @Source dto.ContainerImage
 */

import { DtoContainerImageLayer } from './dto.containerimagelayer';
export interface DtoContainerImage {
  arch?: string;
  digest?: string;
  layers?: DtoContainerImageLayer[];
  os?: string;
  size?: number;
}
