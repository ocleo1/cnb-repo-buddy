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
 * @Source api.PostTagFrom
 */

export interface ApiPostTagFrom {
  /**
   * 标签的描述信息。
   */
  message?: string;
  /**
   * 标签名称。
   */
  name?: string;
  /**
   * 标签指向的目标对象。格式：`分支名称`,`标签名称`,`提交哈希`
   */
  target?: string;
}
