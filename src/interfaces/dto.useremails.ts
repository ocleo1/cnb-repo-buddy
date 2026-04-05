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
 * @Source dto.UserEmails
 */

export interface DtoUserEmails {
  /**
   * ContactEmail 用户通知邮箱
   */
  contact_email?: string;
  /**
   * Email 用户git提交邮箱，是 emails 里面的某一个
   */
  email?: string;
  /**
   * Emails 邮箱列表
   */
  emails?: string[];
  /**
   * 系统默认邮箱
   */
  system_email?: string;
  /**
   * 系统默认邮箱是否可以通知
   */
  system_email_contact?: boolean;
}
