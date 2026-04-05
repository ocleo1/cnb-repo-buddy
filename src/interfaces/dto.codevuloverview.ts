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
 * @Source dto.CodeVulOverview
 */

export interface DtoCodeVulOverview {
  /**
   * 忽略的严重风险漏洞的数量
   */
  critical_vul_ignore_cnt?: number;
  /**
   * 打开的严重风险级别漏洞的数量
   */
  critical_vul_open_cnt?: number;
  /**
   * 是否开启代码漏洞扫描
   */
  enable?: boolean;
  /**
   * 忽略的高风险级别漏洞的数量
   */
  high_vul_ignore_cnt?: number;
  /**
   * 打开的高风险级别漏洞的数量
   */
  high_vul_open_cnt?: number;
  /**
   * 忽略问题数量
   */
  ignored?: number;
  /**
   * 忽略的低风险级别漏洞的数量
   */
  low_vul_ignore_cnt?: number;
  /**
   * 打开的低风险级别漏洞的数量
   */
  low_vul_open_cnt?: number;
  /**
   * 忽略的中风险级别漏洞的数量
   */
  medium_vul_ignore_cnt?: number;
  /**
   * 打开的中风险级别漏洞的数量
   */
  medium_vul_open_cnt?: number;
  /**
   * 开启中问题数量
   */
  open?: number;
}
