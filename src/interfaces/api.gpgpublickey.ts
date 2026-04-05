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
 * @Source api.GPGPublicKey
 */

import { ApiGPGEmail } from './api.gpgemail';
import { ApiGPGSubkey } from './api.gpgsubkey';
export interface ApiGPGPublicKey {
  /**
   * 主密钥添加时间
   */
  created_at?: string;
  /**
   * 邮箱
   */
  emails?: ApiGPGEmail[];
  /**
   * 主密钥过期时间
   */
  expired_at?: string;
  /**
   * 主密钥ID
   */
  id?: string;
  /**
   * 公钥 KeyID
   */
  key_id?: string;
  /**
   * 标题
   */
  name?: string;
  /**
   * PGP公钥文本
   */
  raw_key?: string;
  /**
   * 子密钥
   */
  subkeys?: ApiGPGSubkey[];
}
