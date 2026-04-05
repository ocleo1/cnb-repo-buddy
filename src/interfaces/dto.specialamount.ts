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
 * @Source dto.SpecialAmount
 */

export interface DtoSpecialAmount {
  /**
   * 云原生构建cpu核时
   */
  compute_build_corehour?: number;
  compute_build_desc?: string;
  /**
   * 过期时间时为 null 时永久有效
   */
  compute_build_expire?: string;
  /**
   * 云原生构建gpu核时
   */
  compute_build_gpu_corehour?: number;
  compute_build_gpu_desc?: string;
  /**
   * 过期时间时为 null 时永久有效
   */
  compute_build_gpu_expire?: string;
  /**
   * 云原生开发cpu核时
   */
  compute_develop_corehour?: number;
  compute_develop_desc?: string;
  /**
   * 过期时间时为 null 时永久有效
   */
  compute_develop_expire?: string;
  /**
   * 云原生开发gpu核时
   */
  compute_develop_gpu_corehour?: number;
  compute_develop_gpu_desc?: string;
  /**
   * 过期时间时为 null 时永久有效
   */
  compute_develop_gpu_expire?: string;
  storage_git_desc?: string;
  /**
   * 过期时间时为 null 时永久有效
   */
  storage_git_expire?: string;
  /**
   * git存储空间
   */
  storage_git_gib?: number;
  storage_object_desc?: string;
  /**
   * 过期时间时为 null 时永久有效
   */
  storage_object_expire?: string;
  /**
   * 对象存储空间
   */
  storage_object_gib?: number;
}
