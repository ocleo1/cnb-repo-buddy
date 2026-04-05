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
 * @Source dto.RepoSecurityRiskCnt
 */

export interface DtoRepoSecurityRiskCnt {
  /**
   * 是否开启源码扫描
   */
  code_issue_enable?: boolean;
  /**
   * 源码扫描风险数量 (严重+高风险）
   */
  code_issue_risk_cnt?: number;
  /**
   * 是否开启代码 License 扫描
   */
  code_license_enable?: boolean;
  /**
   * License风险数量 (高风险）
   */
  code_license_risk_cnt?: number;
  /**
   * 是否开启代码敏感信息扫描
   */
  code_sensitive_enable?: boolean;
  /**
   * 敏感信息风险数量（高风险）
   */
  code_sensitive_risk_cnt?: number;
  /**
   * 是否开启代码漏洞扫描
   */
  code_vulnerability_enable?: boolean;
  /**
   * 代码漏洞风险数量（严重+高风险）
   */
  code_vulnerability_risk_cnt?: number;
  /**
   * 是否开启安全模块
   */
  enable?: boolean;
  /**
   * 总计数
   */
  total?: number;
}
