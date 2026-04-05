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
 * @Source dto.Slugs
 */

import { ConstantSlugType } from '../enums/constant.slugtype';
export interface DtoSlugs {
  created_at?: string;
  freeze?: boolean;
  path?: string;
  resource_id?: number;
  resource_type?: ConstantSlugType;
  root_freeze?: boolean;
  root_id?: number;
  updated_at?: string;
}
