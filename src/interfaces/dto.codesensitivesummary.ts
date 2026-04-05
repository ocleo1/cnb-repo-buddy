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
 * @Source dto.CodeSensitiveSummary
 */

export interface DtoCodeSensitiveSummary {
  /**
   * 是否开启代码敏感信息扫描
   */
  enable?: boolean;
  /**
   * 高风险问题数量
   */
  high_count?: number;
  /**
   * 高风险问题忽略数量
   */
  high_ignore_count?: number;
  /**
   * 忽略问题数量
   */
  ignored?: number;
  /**
   * 低风险问题数量
   */
  low_count?: number;
  /**
   * 低风险问题忽略数量
   */
  low_ignore_count?: number;
  /**
   * 中风险问题数量
   */
  medium_count?: number;
  /**
   * 中风险问题忽略数量
   */
  medium_ignore_count?: number;
  /**
   * 开启中问题数量
   */
  open?: number;
}
