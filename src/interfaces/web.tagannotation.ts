// @ts-nocheck
/* tslint:disable */
/* eslint-disable */
/*
 * -------------------------------------------------------------------------
 * ## THIS FILE WAS GENERATED VIA CNB-API-GENERATE                        ##
 * ##                                                                     ##
 * ## AUTHOR: bapelin                                                     ##
 * ## SOURCE: https://cnb.woa.com/cnb/frontend-science/cnb-api-generate   ##
 * -------------------------------------------------------------------------
 * @Version 1.0.2
 * @Source web.TagAnnotation
 */

export interface WebTagAnnotation {
  /**
   * 元数据键名。
   */
  key?: string;
  /**
   * 元数据信息，用于记录标签元数据的更新操作信息，包括操作者、操作时间、平台来源等审计信息。
   */
  meta?: Record<string, any>;
  /**
   * 元数据值。
   */
  value?: string;
}
