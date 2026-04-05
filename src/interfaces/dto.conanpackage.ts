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
 * @Source dto.ConanPackage
 */

export interface DtoConanPackage {
  arch?: string;
  build_type?: string;
  compiler?: Record<string, string>;
  options?: Record<string, string>;
  os?: string;
  package_id?: string;
  package_revision?: string;
  requires?: string[];
}
