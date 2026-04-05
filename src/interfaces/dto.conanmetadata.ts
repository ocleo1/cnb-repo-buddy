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
 * @Source dto.ConanMetaData
 */

import { DtoConanPackage } from './dto.conanpackage';
export interface DtoConanMetaData {
  author?: string;
  /**
   * conan 的 package 列表
   */
  conan_packages?: DtoConanPackage[];
  /**
   * conan recipe 的 revision, conan 制品专用字段
   */
  conan_recipe_revision?: string;
  conan_reference?: string;
  home_page?: string;
  license_url?: string;
  package_name?: string;
  package_tag?: string;
  package_type?: string;
  readme?: string;
  repository_url?: string;
}
