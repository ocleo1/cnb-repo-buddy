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
 * @Source dto.UserFollowResult
 */

export interface DtoUserFollowResult {
  freeze?: boolean;
  /**
   * 查询人是否follow了此用户
   */
  is_following?: boolean;
  locked?: boolean;
  nickname?: string;
  username?: string;
}
