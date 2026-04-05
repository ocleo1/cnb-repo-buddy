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
 * @Source dto.MetadataCondition
 */

export interface DtoMetadataCondition {
  /**
   * 运算符: "is", "is not", "contains", "not contains", "starts with", "ends with", "is empty", "is not empty"
   */
  comparison_operator?: string;
  /**
   * 字段名称: "position", "path", "type"
   */
  name?: string;
  /**
   * 比较值（"is empty" 和 "is not empty" 时忽略此字段）
   */
  value?: string;
}
