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
 * @Source dto.CodeLicenseOverview
 */

export interface DtoCodeLicenseOverview {
  /**
   * 是否开启 License 扫描
   */
  enable?: boolean;
  /**
   * 高风险 License 数量
   */
  high_risk_cnt?: number;
  /**
   * 低风险 License 数量
   */
  low_risk_cnt?: number;
  /**
   * 中风险 License 数量
   */
  medium_risk_cnt?: number;
  /**
   * 未知风险 License 数量
   */
  na_risk_cnt?: number;
}
