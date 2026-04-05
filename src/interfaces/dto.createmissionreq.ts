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
 * @Source dto.CreateMissionReq
 */

export interface DtoCreateMissionReq {
  description?: string;
  name?: string;
  repos?: string[];
  /**
   * @default public
   */
  visibility?: 'public' | 'private';
}
