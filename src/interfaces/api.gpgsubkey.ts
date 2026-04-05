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
 * @Source api.GPGSubkey
 */

export interface ApiGPGSubkey {
  /**
   * 子密钥添加时间
   */
  created_at?: string;
  /**
   * 子密钥过期时间
   */
  expired_at?: string;
  /**
   * 子密钥ID
   */
  id?: string;
  /**
   * 子密钥 KeyID
   */
  key_id?: string;
  /**
   * 主密钥 ID
   */
  primary_key_id?: string;
}
